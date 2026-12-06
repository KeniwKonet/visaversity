-- Flymatas Aviation Varsity: core schema
-- Roles: student (default), tutor, admin. Payments are manual bank transfers that an admin confirms.

create extension if not exists pgcrypto;

-- ───────────────────────── Profiles and roles ─────────────────────────
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text not null default '',
  phone       text,
  country     text,
  avatar_url  text,
  headline    text,
  bio         text,
  role        text not null default 'student' check (role in ('student','tutor','admin')),
  notify      jsonb not null default '{"lessons":true,"results":true,"offers":true,"certificates":true}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (new.id, new.email,
          coalesce(new.raw_user_meta_data->>'full_name', ''),
          new.raw_user_meta_data->>'phone');
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

create or replace function public.is_tutor()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('tutor','admin'))
$$;

-- Users may edit their own profile but never their own role.
create or replace function public.guard_profile_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null and not public.is_admin() then
    raise exception 'Only an admin can change roles';
  end if;
  new.updated_at := now();
  return new;
end $$;

create trigger profiles_guard_role
  before update on public.profiles
  for each row execute function public.guard_profile_role();

-- ───────────────────────── Catalogue ─────────────────────────
create table public.categories (
  slug     text primary key,
  label    text not null,
  tint     text not null default '#E7F0FF',
  bar      text not null default '#2CCBF5',
  icon     text not null default 'M4 4h12l4 4v12H4z',
  position int  not null default 0
);

create table public.courses (
  id               uuid primary key default gen_random_uuid(),
  slug             text unique not null,
  code             text unique not null,
  title            text not null,
  subtitle         text,
  description      text,
  category         text not null references public.categories(slug),
  level            text not null default 'Beginner',
  duration_label   text,
  price_usd        numeric(12,2),
  was_usd          numeric(12,2),
  price_ngn        numeric(14,2),
  was_ngn          numeric(14,2),
  has_certificate  boolean not null default true,
  outcomes         text[] not null default '{}',
  requirements     text[] not null default '{}',
  cover_url        text,
  status           text not null default 'draft' check (status in ('draft','pending','published','archived')),
  featured         boolean not null default false,
  tutor_id         uuid references public.profiles(id) on delete set null,
  review_note      text,
  published_at     timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index courses_status_idx on public.courses(status);
create index courses_tutor_idx on public.courses(tutor_id);

create table public.modules (
  id         uuid primary key default gen_random_uuid(),
  course_id  uuid not null references public.courses(id) on delete cascade,
  position   int  not null default 0,
  title      text not null
);
create index modules_course_idx on public.modules(course_id, position);

create table public.lessons (
  id              uuid primary key default gen_random_uuid(),
  module_id       uuid not null references public.modules(id) on delete cascade,
  course_id       uuid not null references public.courses(id) on delete cascade,
  position        int  not null default 0,
  title           text not null,
  kind            text not null default 'video' check (kind in ('video','text','quiz','file')),
  duration_label  text,
  is_preview      boolean not null default false,
  created_at      timestamptz not null default now()
);
create index lessons_module_idx on public.lessons(module_id, position);
create index lessons_course_idx on public.lessons(course_id);

-- The paid part of a lesson, kept apart from the public outline.
create table public.lesson_content (
  lesson_id      uuid primary key references public.lessons(id) on delete cascade,
  course_id      uuid not null references public.courses(id) on delete cascade,
  video_url      text,
  body           text,
  resource_path  text            -- object path in the private lesson-files bucket
);

create table public.quizzes (
  id          uuid primary key default gen_random_uuid(),
  course_id   uuid not null references public.courses(id) on delete cascade,
  lesson_id   uuid unique references public.lessons(id) on delete cascade,
  title       text not null,
  pass_mark   int  not null default 70 check (pass_mark between 0 and 100),
  created_at  timestamptz not null default now()
);

create table public.quiz_questions (
  id         uuid primary key default gen_random_uuid(),
  quiz_id    uuid not null references public.quizzes(id) on delete cascade,
  position   int  not null default 0,
  prompt     text not null,
  options    jsonb not null default '[]'::jsonb,   -- array of strings
  explanation text
);

-- Answers live apart so students can read questions without the key.
create table public.quiz_answer_keys (
  question_id   uuid primary key references public.quiz_questions(id) on delete cascade,
  correct_index int  not null
);

-- ───────────────────────── Commerce (manual payments) ─────────────────────────
create table public.coupons (
  code        text primary key,
  percent_off int check (percent_off between 1 and 100),
  max_uses    int,
  used_count  int not null default 0,
  expires_at  timestamptz,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create sequence public.order_ref_seq start 10001;

create table public.orders (
  id             uuid primary key default gen_random_uuid(),
  ref            text unique not null default ('FAV-' || nextval('public.order_ref_seq')),
  user_id        uuid not null references public.profiles(id) on delete cascade,
  status         text not null default 'pending'
                 check (status in ('pending','awaiting_confirmation','paid','rejected','cancelled','refunded')),
  currency       text not null default 'ngn' check (currency in ('ngn','usd')),
  subtotal       numeric(14,2) not null default 0,
  discount       numeric(14,2) not null default 0,
  total          numeric(14,2) not null default 0,
  coupon_code    text references public.coupons(code),
  payment_method text not null default 'bank_transfer',
  payer_name     text,
  proof_path     text,          -- object path in the private payment-proofs bucket
  note           text,
  admin_note     text,
  confirmed_by   uuid references public.profiles(id),
  confirmed_at   timestamptz,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index orders_user_idx on public.orders(user_id);
create index orders_status_idx on public.orders(status);

create table public.order_items (
  id        uuid primary key default gen_random_uuid(),
  order_id  uuid not null references public.orders(id) on delete cascade,
  course_id uuid not null references public.courses(id),
  price     numeric(14,2) not null
);
create index order_items_order_idx on public.order_items(order_id);

-- ───────────────────────── Learning ─────────────────────────
create table public.enrollments (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles(id) on delete cascade,
  course_id     uuid not null references public.courses(id) on delete cascade,
  order_id      uuid references public.orders(id) on delete set null,
  status        text not null default 'active' check (status in ('active','completed','revoked')),
  enrolled_at   timestamptz not null default now(),
  completed_at  timestamptz,
  unique (user_id, course_id)
);
create index enrollments_course_idx on public.enrollments(course_id);

create table public.lesson_progress (
  user_id       uuid not null references public.profiles(id) on delete cascade,
  lesson_id     uuid not null references public.lessons(id) on delete cascade,
  course_id     uuid not null references public.courses(id) on delete cascade,
  completed_at  timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
create index lesson_progress_course_idx on public.lesson_progress(user_id, course_id);

create table public.quiz_attempts (
  id          uuid primary key default gen_random_uuid(),
  quiz_id     uuid not null references public.quizzes(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  answers     jsonb not null,
  score       int not null,
  passed      boolean not null,
  created_at  timestamptz not null default now()
);
create index quiz_attempts_user_idx on public.quiz_attempts(user_id, quiz_id);

create table public.certificates (
  id           uuid primary key default gen_random_uuid(),
  code         text unique not null,
  user_id      uuid not null references public.profiles(id) on delete cascade,
  course_id    uuid not null references public.courses(id) on delete cascade,
  holder_name  text not null,
  course_title text not null,
  issued_at    timestamptz not null default now(),
  revoked      boolean not null default false,
  unique (user_id, course_id)
);

create table public.reviews (
  id         uuid primary key default gen_random_uuid(),
  course_id  uuid not null references public.courses(id) on delete cascade,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  rating     int not null check (rating between 1 and 5),
  body       text,
  created_at timestamptz not null default now(),
  unique (course_id, user_id)
);

-- ───────────────────────── Content and leads ─────────────────────────
create table public.blog_posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title        text not null,
  excerpt      text,
  body         text,
  tag          text,
  cover_url    text,
  status       text not null default 'draft' check (status in ('draft','published')),
  author_id    uuid references public.profiles(id) on delete set null,
  published_at timestamptz,
  created_at   timestamptz not null default now()
);

create table public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  phone      text,
  subject    text,
  message    text not null,
  status     text not null default 'new' check (status in ('new','read','replied')),
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  email           text primary key,
  name            text,
  source          text,
  created_at      timestamptz not null default now(),
  unsubscribed_at timestamptz
);

create table public.tutor_applications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references public.profiles(id) on delete set null,
  name        text not null,
  email       text not null,
  phone       text,
  expertise   text,
  course_idea text,
  links       text,
  status      text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewed_by uuid references public.profiles(id),
  created_at  timestamptz not null default now()
);

create table public.payouts (
  id         uuid primary key default gen_random_uuid(),
  tutor_id   uuid not null references public.profiles(id) on delete cascade,
  amount     numeric(14,2) not null,
  currency   text not null default 'ngn',
  period     text,
  status     text not null default 'scheduled' check (status in ('scheduled','paid')),
  paid_at    timestamptz,
  created_at timestamptz not null default now()
);

-- Site settings (bank details, exchange rate, tutor share, contacts). Readable by all.
create table public.settings (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

-- updated_at helpers
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at := now(); return new; end $$;
create trigger courses_touch before update on public.courses for each row execute function public.touch_updated_at();
create trigger orders_touch  before update on public.orders  for each row execute function public.touch_updated_at();
