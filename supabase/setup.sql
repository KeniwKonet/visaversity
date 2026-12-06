-- Flymatas Aviation Varsity: full database setup.
-- Paste into Supabase → SQL Editor and run once on a new project.
-- Generated from supabase/migrations/*.sql — edit those, not this file.

-- ===== 20261206000100_schema.sql =====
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

-- ===== 20261206000200_security_and_rpc.sql =====
-- Row level security, helper views and RPCs

-- ───────────────────────── Helpers ─────────────────────────
create or replace function public.is_enrolled(p_course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.enrollments
                 where user_id = auth.uid() and course_id = p_course and status <> 'revoked')
$$;

create or replace function public.owns_course(p_course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.courses where id = p_course and tutor_id = auth.uid())
$$;

create or replace function public.course_is_published(p_course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.courses where id = p_course and status = 'published')
$$;

create or replace function public.can_manage_course(p_course uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin() or public.owns_course(p_course)
$$;

create or replace function public.teaches_student(p_student uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.enrollments e join public.courses c on c.id = e.course_id
                 where e.user_id = p_student and c.tutor_id = auth.uid())
$$;

-- Tutors may draft and submit for review; only admins publish or archive.
create or replace function public.guard_course_status()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.status in ('published','archived')
       and (tg_op = 'INSERT' or new.status is distinct from old.status) then
      raise exception 'Only an admin can publish or archive a course';
    end if;
    if tg_op = 'UPDATE' and new.tutor_id is distinct from old.tutor_id then
      raise exception 'Only an admin can reassign a course';
    end if;
  end if;
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end $$;
create trigger courses_guard_status before insert or update on public.courses
  for each row execute function public.guard_course_status();

-- ───────────────────────── Enable RLS ─────────────────────────
alter table public.profiles               enable row level security;
alter table public.categories             enable row level security;
alter table public.courses                enable row level security;
alter table public.modules                enable row level security;
alter table public.lessons                enable row level security;
alter table public.lesson_content         enable row level security;
alter table public.quizzes                enable row level security;
alter table public.quiz_questions         enable row level security;
alter table public.quiz_answer_keys       enable row level security;
alter table public.coupons                enable row level security;
alter table public.orders                 enable row level security;
alter table public.order_items            enable row level security;
alter table public.enrollments            enable row level security;
alter table public.lesson_progress        enable row level security;
alter table public.quiz_attempts          enable row level security;
alter table public.certificates           enable row level security;
alter table public.reviews                enable row level security;
alter table public.blog_posts             enable row level security;
alter table public.contact_messages       enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.tutor_applications     enable row level security;
alter table public.payouts                enable row level security;
alter table public.settings               enable row level security;

-- profiles
create policy "own profile"        on public.profiles for select using (id = auth.uid());
create policy "admin reads all"    on public.profiles for select using (public.is_admin());
create policy "tutor reads students" on public.profiles for select using (public.teaches_student(id));
create policy "update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "admin updates"      on public.profiles for update using (public.is_admin());

-- Public instructor cards (no email or phone)
create or replace view public.instructors as
  select id, full_name, avatar_url, headline, bio from public.profiles where role in ('tutor','admin');
grant select on public.instructors to anon, authenticated;

-- categories
create policy "categories readable" on public.categories for select using (true);
create policy "admin writes categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());

-- courses
create policy "published courses readable" on public.courses for select
  using (status = 'published' or tutor_id = auth.uid() or public.is_admin() or public.is_enrolled(id));
create policy "tutors create courses" on public.courses for insert
  with check (public.is_tutor() and (tutor_id = auth.uid() or public.is_admin()));
create policy "owners and admins update" on public.courses for update
  using (tutor_id = auth.uid() or public.is_admin());
create policy "admins delete, owners delete drafts" on public.courses for delete
  using (public.is_admin() or (tutor_id = auth.uid() and status = 'draft'));

-- modules / lessons (outline is public for published courses)
create policy "outline readable" on public.modules for select
  using (public.course_is_published(course_id) or public.can_manage_course(course_id) or public.is_enrolled(course_id));
create policy "managers write modules" on public.modules for all
  using (public.can_manage_course(course_id)) with check (public.can_manage_course(course_id));

create policy "outline readable" on public.lessons for select
  using (public.course_is_published(course_id) or public.can_manage_course(course_id) or public.is_enrolled(course_id));
create policy "managers write lessons" on public.lessons for all
  using (public.can_manage_course(course_id)) with check (public.can_manage_course(course_id));

create policy "content for enrolled or preview" on public.lesson_content for select
  using (public.is_enrolled(course_id) or public.can_manage_course(course_id)
         or exists (select 1 from public.lessons l where l.id = lesson_id and l.is_preview
                    and public.course_is_published(l.course_id)));
create policy "managers write content" on public.lesson_content for all
  using (public.can_manage_course(course_id)) with check (public.can_manage_course(course_id));

-- quizzes
create policy "quiz readable to learners" on public.quizzes for select
  using (public.is_enrolled(course_id) or public.can_manage_course(course_id));
create policy "managers write quizzes" on public.quizzes for all
  using (public.can_manage_course(course_id)) with check (public.can_manage_course(course_id));

create policy "questions readable to learners" on public.quiz_questions for select
  using (exists (select 1 from public.quizzes q where q.id = quiz_id
                 and (public.is_enrolled(q.course_id) or public.can_manage_course(q.course_id))));
create policy "managers write questions" on public.quiz_questions for all
  using (exists (select 1 from public.quizzes q where q.id = quiz_id and public.can_manage_course(q.course_id)))
  with check (exists (select 1 from public.quizzes q where q.id = quiz_id and public.can_manage_course(q.course_id)));

create policy "managers only" on public.quiz_answer_keys for all
  using (exists (select 1 from public.quiz_questions qq join public.quizzes q on q.id = qq.quiz_id
                 where qq.id = question_id and public.can_manage_course(q.course_id)))
  with check (exists (select 1 from public.quiz_questions qq join public.quizzes q on q.id = qq.quiz_id
                 where qq.id = question_id and public.can_manage_course(q.course_id)));

-- coupons (validated inside create_order)
create policy "admin coupons" on public.coupons for all using (public.is_admin()) with check (public.is_admin());

-- orders (created and paid through RPCs)
create policy "own orders"   on public.orders for select using (user_id = auth.uid());
create policy "admin orders" on public.orders for all using (public.is_admin()) with check (public.is_admin());
create policy "own items"    on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())));
create policy "admin items"  on public.order_items for all using (public.is_admin()) with check (public.is_admin());

-- enrollments
create policy "own enrollments"   on public.enrollments for select using (user_id = auth.uid());
create policy "tutor sees roster" on public.enrollments for select using (public.owns_course(course_id));
create policy "admin enrollments" on public.enrollments for all using (public.is_admin()) with check (public.is_admin());

-- progress
create policy "own progress read"  on public.lesson_progress for select using (user_id = auth.uid() or public.can_manage_course(course_id));
create policy "own progress write" on public.lesson_progress for insert
  with check (user_id = auth.uid() and public.is_enrolled(course_id));
create policy "own progress undo"  on public.lesson_progress for delete using (user_id = auth.uid());

-- quiz attempts (insert through submit_quiz)
create policy "attempts readable" on public.quiz_attempts for select
  using (user_id = auth.uid() or exists (select 1 from public.quizzes q where q.id = quiz_id and public.can_manage_course(q.course_id)));

-- certificates (issued through issue_certificate, verified through verify_certificate)
create policy "own certificates"   on public.certificates for select using (user_id = auth.uid());
create policy "admin certificates" on public.certificates for all using (public.is_admin()) with check (public.is_admin());

-- reviews
create policy "reviews readable" on public.reviews for select using (true);
create policy "enrolled review"  on public.reviews for insert with check (user_id = auth.uid() and public.is_enrolled(course_id));
create policy "edit own review"  on public.reviews for update using (user_id = auth.uid());
create policy "delete review"    on public.reviews for delete using (user_id = auth.uid() or public.is_admin());

-- blog
create policy "published posts" on public.blog_posts for select using (status = 'published' or public.is_admin());
create policy "admin posts"     on public.blog_posts for all using (public.is_admin()) with check (public.is_admin());

-- leads
create policy "anyone can write" on public.contact_messages for insert with check (true);
create policy "admin messages"   on public.contact_messages for all using (public.is_admin()) with check (public.is_admin());
create policy "admin subscribers" on public.newsletter_subscribers for all using (public.is_admin()) with check (public.is_admin());
create policy "anyone can apply"  on public.tutor_applications for insert with check (user_id is null or user_id = auth.uid());
create policy "own application"   on public.tutor_applications for select using (user_id = auth.uid());
create policy "admin applications" on public.tutor_applications for all using (public.is_admin()) with check (public.is_admin());

-- payouts
create policy "own payouts"   on public.payouts for select using (tutor_id = auth.uid());
create policy "admin payouts" on public.payouts for all using (public.is_admin()) with check (public.is_admin());

-- settings
create policy "settings readable" on public.settings for select using (true);
create policy "admin settings"    on public.settings for all using (public.is_admin()) with check (public.is_admin());

-- ───────────────────────── RPCs ─────────────────────────

-- Create an order at server-side prices. Skips courses the buyer already has.
create or replace function public.create_order(p_course_ids uuid[], p_currency text default 'ngn', p_coupon text default null)
returns public.orders language plpgsql security definer set search_path = public as $$
declare
  v_order public.orders;
  v_sub numeric := 0;
  v_pct int := 0;
  v_course record;
  v_rate numeric;
  v_price numeric;
  v_count int := 0;
begin
  if auth.uid() is null then raise exception 'Please sign in first'; end if;
  if p_currency not in ('ngn','usd') then raise exception 'Unsupported currency'; end if;

  select coalesce((value->>'usd_to_ngn')::numeric, 1600) into v_rate from public.settings where key = 'exchange';
  v_rate := coalesce(v_rate, 1600);

  if p_coupon is not null and length(trim(p_coupon)) > 0 then
    select percent_off into v_pct from public.coupons
     where upper(code) = upper(trim(p_coupon)) and active
       and (expires_at is null or expires_at > now())
       and (max_uses is null or used_count < max_uses);
    if v_pct is null then raise exception 'That coupon is not valid'; end if;
  end if;

  insert into public.orders (user_id, currency, coupon_code)
  values (auth.uid(), p_currency,
          case when v_pct > 0 then (select code from public.coupons where upper(code) = upper(trim(p_coupon))) end)
  returning * into v_order;

  for v_course in
    select * from public.courses where id = any(p_course_ids) and status = 'published'
  loop
    continue when public.is_enrolled(v_course.id);
    if p_currency = 'usd' then
      v_price := v_course.price_usd;
    else
      v_price := coalesce(v_course.price_ngn, round(v_course.price_usd * v_rate, -2));
    end if;
    if v_price is null then raise exception '% is not on sale yet', v_course.title; end if;
    insert into public.order_items (order_id, course_id, price) values (v_order.id, v_course.id, v_price);
    v_sub := v_sub + v_price;
    v_count := v_count + 1;
  end loop;

  if v_count = 0 then raise exception 'Nothing to buy: you may already have these courses'; end if;

  update public.orders
     set subtotal = v_sub,
         discount = round(v_sub * coalesce(v_pct,0) / 100.0, 2),
         total    = v_sub - round(v_sub * coalesce(v_pct,0) / 100.0, 2)
   where id = v_order.id
  returning * into v_order;

  return v_order;
end $$;

-- Buyer tells us they've paid (with an optional receipt upload).
create or replace function public.submit_payment(p_order uuid, p_payer text, p_proof_path text default null, p_note text default null)
returns public.orders language plpgsql security definer set search_path = public as $$
declare v_order public.orders;
begin
  update public.orders
     set status = 'awaiting_confirmation', payer_name = p_payer,
         proof_path = coalesce(p_proof_path, proof_path), note = p_note
   where id = p_order and user_id = auth.uid() and status in ('pending','awaiting_confirmation')
  returning * into v_order;
  if v_order.id is null then raise exception 'Order not found'; end if;
  return v_order;
end $$;

-- Admin confirms money arrived: order paid, buyer enrolled.
create or replace function public.confirm_order(p_order uuid, p_note text default null)
returns public.orders language plpgsql security definer set search_path = public as $$
declare v_order public.orders;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  update public.orders
     set status = 'paid', confirmed_by = auth.uid(), confirmed_at = now(), admin_note = coalesce(p_note, admin_note)
   where id = p_order and status in ('pending','awaiting_confirmation')
  returning * into v_order;
  if v_order.id is null then raise exception 'Order not found or already handled'; end if;

  insert into public.enrollments (user_id, course_id, order_id)
  select v_order.user_id, oi.course_id, v_order.id from public.order_items oi where oi.order_id = v_order.id
  on conflict (user_id, course_id) do update set status = 'active', order_id = excluded.order_id;

  if v_order.coupon_code is not null then
    update public.coupons set used_count = used_count + 1 where code = v_order.coupon_code;
  end if;
  return v_order;
end $$;

create or replace function public.reject_order(p_order uuid, p_note text)
returns public.orders language plpgsql security definer set search_path = public as $$
declare v_order public.orders;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  update public.orders set status = 'rejected', admin_note = p_note, confirmed_by = auth.uid(), confirmed_at = now()
   where id = p_order and status in ('pending','awaiting_confirmation')
  returning * into v_order;
  if v_order.id is null then raise exception 'Order not found or already handled'; end if;
  return v_order;
end $$;

-- Grade a quiz without ever sending the answer key to the browser.
create or replace function public.submit_quiz(p_quiz uuid, p_answers int[])
returns json language plpgsql security definer set search_path = public as $$
declare
  v_quiz public.quizzes;
  v_total int; v_right int; v_score int; v_passed boolean;
  v_review json;
begin
  select * into v_quiz from public.quizzes where id = p_quiz;
  if v_quiz.id is null then raise exception 'Quiz not found'; end if;
  if not (public.is_enrolled(v_quiz.course_id) or public.can_manage_course(v_quiz.course_id)) then
    raise exception 'Enrol in the course to take this quiz';
  end if;

  with q as (
    select qq.id, qq.position, k.correct_index,
           p_answers[row_number() over (order by qq.position, qq.id)] as given
      from public.quiz_questions qq join public.quiz_answer_keys k on k.question_id = qq.id
     where qq.quiz_id = p_quiz
  )
  select count(*), count(*) filter (where given = correct_index),
         json_agg(json_build_object('question', id, 'given', given, 'correct', correct_index) order by position)
    into v_total, v_right, v_review from q;

  v_score := case when v_total = 0 then 0 else round(100.0 * v_right / v_total) end;
  v_passed := v_score >= v_quiz.pass_mark;

  insert into public.quiz_attempts (quiz_id, user_id, answers, score, passed)
  values (p_quiz, auth.uid(), to_jsonb(p_answers), v_score, v_passed);

  if v_passed and v_quiz.lesson_id is not null and public.is_enrolled(v_quiz.course_id) then
    insert into public.lesson_progress (user_id, lesson_id, course_id)
    values (auth.uid(), v_quiz.lesson_id, v_quiz.course_id) on conflict do nothing;
  end if;

  return json_build_object('score', v_score, 'passed', v_passed, 'right', v_right,
                           'total', v_total, 'pass_mark', v_quiz.pass_mark, 'review', v_review);
end $$;

-- Issue a certificate once every lesson is complete.
create or replace function public.issue_certificate(p_course uuid)
returns public.certificates language plpgsql security definer set search_path = public as $$
declare
  v_cert public.certificates;
  v_left int;
  v_course public.courses;
  v_name text;
begin
  if not public.is_enrolled(p_course) then raise exception 'You are not enrolled in this course'; end if;
  select * into v_cert from public.certificates where user_id = auth.uid() and course_id = p_course;
  if v_cert.id is not null then return v_cert; end if;

  select count(*) into v_left from public.lessons l
   where l.course_id = p_course
     and not exists (select 1 from public.lesson_progress p where p.lesson_id = l.id and p.user_id = auth.uid());
  if v_left > 0 then raise exception 'Finish the remaining % lesson(s) first', v_left; end if;

  select * into v_course from public.courses where id = p_course;
  if not v_course.has_certificate then raise exception 'This course does not award a certificate'; end if;
  select coalesce(nullif(full_name,''), email) into v_name from public.profiles where id = auth.uid();

  insert into public.certificates (code, user_id, course_id, holder_name, course_title)
  values ('FAV-' || to_char(now(),'YYYY') || '-' || upper(substr(encode(gen_random_bytes(4),'hex'),1,6)),
          auth.uid(), p_course, v_name, v_course.title)
  returning * into v_cert;

  update public.enrollments set status = 'completed', completed_at = now()
   where user_id = auth.uid() and course_id = p_course;
  return v_cert;
end $$;

-- Public certificate check: limited fields only.
create or replace function public.verify_certificate(p_code text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object('code', c.code, 'holder', c.holder_name, 'course', c.course_title,
                           'issued_at', c.issued_at, 'valid', not c.revoked)
    from public.certificates c where upper(c.code) = upper(trim(p_code))
$$;

create or replace function public.subscribe_newsletter(p_email text, p_name text default null, p_source text default 'site')
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Enter a valid email'; end if;
  insert into public.newsletter_subscribers (email, name, source)
  values (lower(trim(p_email)), p_name, p_source)
  on conflict (email) do update set unsubscribed_at = null, name = coalesce(excluded.name, newsletter_subscribers.name);
end $$;

-- Admin: approve a tutor application (promotes the account if it exists).
create or replace function public.review_tutor_application(p_id uuid, p_approve boolean)
returns public.tutor_applications language plpgsql security definer set search_path = public as $$
declare v_app public.tutor_applications; v_uid uuid;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  update public.tutor_applications set status = case when p_approve then 'approved' else 'rejected' end,
         reviewed_by = auth.uid()
   where id = p_id returning * into v_app;
  if p_approve then
    v_uid := coalesce(v_app.user_id, (select id from public.profiles where lower(email) = lower(v_app.email)));
    if v_uid is not null then update public.profiles set role = 'tutor' where id = v_uid and role = 'student'; end if;
  end if;
  return v_app;
end $$;

-- Dashboards
create or replace function public.admin_stats()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  return json_build_object(
    'students',        (select count(*) from public.profiles where role = 'student'),
    'tutors',          (select count(*) from public.profiles where role = 'tutor'),
    'courses_live',    (select count(*) from public.courses where status = 'published'),
    'courses_pending', (select count(*) from public.courses where status = 'pending'),
    'orders_waiting',  (select count(*) from public.orders where status = 'awaiting_confirmation'),
    'revenue_ngn',     (select coalesce(sum(total),0) from public.orders where status = 'paid' and currency = 'ngn'),
    'revenue_usd',     (select coalesce(sum(total),0) from public.orders where status = 'paid' and currency = 'usd'),
    'enrollments',     (select count(*) from public.enrollments),
    'certificates',    (select count(*) from public.certificates),
    'applications',    (select count(*) from public.tutor_applications where status = 'pending'),
    'messages',        (select count(*) from public.contact_messages where status = 'new')
  );
end $$;

create or replace function public.tutor_stats()
returns json language plpgsql stable security definer set search_path = public as $$
declare v_share numeric;
begin
  if not public.is_tutor() then raise exception 'Tutors only'; end if;
  select coalesce((value->>'tutor_share_percent')::numeric, 70) into v_share from public.settings where key = 'payouts';
  v_share := coalesce(v_share, 70);
  return json_build_object(
    'courses',  (select count(*) from public.courses where tutor_id = auth.uid()),
    'live',     (select count(*) from public.courses where tutor_id = auth.uid() and status = 'published'),
    'students', (select count(distinct e.user_id) from public.enrollments e join public.courses c on c.id = e.course_id where c.tutor_id = auth.uid()),
    'share_percent', v_share,
    'earned_ngn', (select round(coalesce(sum(oi.price),0) * v_share / 100, 2) from public.order_items oi
                     join public.orders o on o.id = oi.order_id join public.courses c on c.id = oi.course_id
                    where c.tutor_id = auth.uid() and o.status = 'paid' and o.currency = 'ngn'),
    'earned_usd', (select round(coalesce(sum(oi.price),0) * v_share / 100, 2) from public.order_items oi
                     join public.orders o on o.id = oi.order_id join public.courses c on c.id = oi.course_id
                    where c.tutor_id = auth.uid() and o.status = 'paid' and o.currency = 'usd'),
    'paid_out', (select coalesce(sum(amount),0) from public.payouts where tutor_id = auth.uid() and status = 'paid')
  );
end $$;

-- Who may call what
revoke execute on function public.create_order(uuid[], text, text)             from anon;
revoke execute on function public.submit_payment(uuid, text, text, text)       from anon;
revoke execute on function public.confirm_order(uuid, text)                    from anon;
revoke execute on function public.reject_order(uuid, text)                     from anon;
revoke execute on function public.submit_quiz(uuid, int[])                     from anon;
revoke execute on function public.issue_certificate(uuid)                      from anon;
revoke execute on function public.review_tutor_application(uuid, boolean)      from anon;
revoke execute on function public.admin_stats()                                from anon;
revoke execute on function public.tutor_stats()                                from anon;
grant  execute on function public.verify_certificate(text)                     to anon, authenticated;
grant  execute on function public.subscribe_newsletter(text, text, text)       to anon, authenticated;

-- ───────────────────────── Storage ─────────────────────────
insert into storage.buckets (id, name, public) values
  ('avatars', 'avatars', true),
  ('course-covers', 'course-covers', true),
  ('lesson-files', 'lesson-files', false),
  ('payment-proofs', 'payment-proofs', false)
on conflict (id) do nothing;

-- avatars/<user id>/...
create policy "avatar upload own" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "avatar update own" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- course-covers/<course id>/...  and  lesson-files/<course id>/...
create policy "covers by managers" on storage.objects for insert to authenticated
  with check (bucket_id = 'course-covers' and public.can_manage_course(((storage.foldername(name))[1])::uuid));
create policy "covers update by managers" on storage.objects for update to authenticated
  using (bucket_id = 'course-covers' and public.can_manage_course(((storage.foldername(name))[1])::uuid));
create policy "lesson files by managers" on storage.objects for insert to authenticated
  with check (bucket_id = 'lesson-files' and public.can_manage_course(((storage.foldername(name))[1])::uuid));
create policy "lesson files read" on storage.objects for select to authenticated
  using (bucket_id = 'lesson-files' and (public.is_enrolled(((storage.foldername(name))[1])::uuid)
                                         or public.can_manage_course(((storage.foldername(name))[1])::uuid)));

-- payment-proofs/<user id>/...
create policy "proof upload own" on storage.objects for insert to authenticated
  with check (bucket_id = 'payment-proofs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "proof read own or admin" on storage.objects for select to authenticated
  using (bucket_id = 'payment-proofs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- Public learner count for a course page (no personal data).
create or replace function public.course_learner_count(p_course uuid)
returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.enrollments where course_id = p_course and status <> 'revoked'
$$;
grant execute on function public.course_learner_count(uuid) to anon, authenticated;

-- Coupon preview at checkout: returns the percentage or null (the order RPC re-checks).
create or replace function public.check_coupon(p_code text)
returns int language sql stable security definer set search_path = public as $$
  select percent_off from public.coupons
   where upper(code) = upper(trim(p_code)) and active
     and (expires_at is null or expires_at > now())
     and (max_uses is null or used_count < max_uses)
$$;
revoke execute on function public.check_coupon(text) from anon;

-- Tutor earnings: paid sales of the tutor's own courses (no buyer contact details).
create or replace function public.tutor_sales()
returns table (sold_at timestamptz, code text, title text, currency text, price numeric, share numeric, buyer text)
language sql stable security definer set search_path = public as $$
  select o.confirmed_at, c.code, c.title, o.currency, oi.price,
         round(oi.price * coalesce((select (value->>'tutor_share_percent')::numeric from public.settings where key = 'payouts'), 70) / 100, 2),
         split_part(coalesce(nullif(p.full_name, ''), 'Student'), ' ', 1)
    from public.order_items oi
    join public.orders o on o.id = oi.order_id and o.status = 'paid'
    join public.courses c on c.id = oi.course_id
    join public.profiles p on p.id = o.user_id
   where c.tutor_id = auth.uid() or public.is_admin()
   order by o.confirmed_at desc
   limit 500
$$;
revoke execute on function public.tutor_sales() from anon;

-- Keep course_id consistent down the tree, so RLS checks on course_id can't be sidestepped.
create or replace function public.sync_course_id()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'lessons' then
    select course_id into new.course_id from public.modules where id = new.module_id;
  elsif tg_table_name in ('lesson_content') then
    select course_id into new.course_id from public.lessons where id = new.lesson_id;
  elsif tg_table_name = 'quizzes' and new.lesson_id is not null then
    select course_id into new.course_id from public.lessons where id = new.lesson_id;
  end if;
  if new.course_id is null then raise exception 'Parent not found'; end if;
  return new;
end $$;
create trigger lessons_sync_course before insert or update on public.lessons for each row execute function public.sync_course_id();
create trigger lesson_content_sync_course before insert or update on public.lesson_content for each row execute function public.sync_course_id();
create trigger quizzes_sync_course before insert or update on public.quizzes for each row execute function public.sync_course_id();

-- ===== 20261206000300_seed.sql =====
-- Seed data: categories, the current course catalogue, a sample course outline and quiz, settings, guides.

insert into public.categories (slug,label,tint,bar,icon,position) values
  ('visa','Visa','#E7F0FF','#2CCBF5','M4 4h12l4 4v12H4zM8 10h8M8 14h8M8 18h5',1),
  ('pof','Proof of funds','#FFE9EE','#FD6886','M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 10v4M18 10v4',2),
  ('japa','Japa collection','#ECEBFF','#255BD9','M2 16l20-8-7 12-3-5-5 3zM12 15l3-6',3),
  ('career','Travel careers','#FFF2D9','#F5B82C','M4 8h16v11H4zM9 8V5h6v3M4 13h16',4)
on conflict (slug) do nothing;

insert into public.courses (slug,code,title,category,level,duration_label,price_usd,was_usd,has_certificate,status,featured) values
  ('visa-application-documentation-masterclass','VIS-101','Visa Application and Documentation Masterclass','visa','All levels','6h',50,55,true,'published',true),
  ('how-proof-of-fund-works','POF-102','How Proof of Fund Works – Masterclass','pof','Beginner','30h',5,8,true,'published',true),
  ('japa-companion-masterclass','JPA-201','Flymatas Japa Companion Masterclass: Your Complete Guide to Smart Relocation','japa','All levels','4h 10m',3.50,6,true,'published',true),
  ('japa-for-medical-and-health-workers','JPA-202','Mastering the Means of Japa: Smooth Relocation for Medical and Health Workers','japa','All levels','1h 10m',4,6,true,'published',true),
  ('air-hostess-training','CAB-301','Air Hostess Training','career','Beginner',null,28,30,true,'published',false),
  ('visa-application-form-filling-training','VFF-302','Visa Application and Form Filling Training','career','Beginner','10h',null,null,true,'published',false),
  ('flight-ticket-reservation-training','TKT-303','Flight Ticket Reservation Training','career','Beginner',null,null,null,true,'published',false),
  ('destination-specialist','DST-304','Destination Specialist','career','Beginner',null,null,null,true,'published',false),
  ('tour-operator-excellence','TOP-305','Tour Operator Excellence','career','Beginner','10h',null,null,true,'published',false),
  ('travel-agency-management','TAM-306','Travel Agency Management','career','Beginner','12 weeks',null,null,true,'published',false)
on conflict (code) do nothing;

update public.courses set
  subtitle = 'Prepare a complete, honest visa application and avoid the mistakes that lead to refusals.',
  description = 'A step-by-step masterclass on how embassies decide, which documents to prepare, how to present proof of funds and how to fill application forms without errors. Built from real cases handled by the Flymatas visa team.',
  outcomes = array['Pick the right visa type for your trip','Build a complete document file','Present strong proof of funds','Fill forms consistently and correctly','Prepare for biometrics and interviews','Respond to a refusal and reapply'],
  requirements = array['A valid international passport (or one in progress)','A phone or laptop with internet']
where code = 'VIS-101';

do $$
declare c uuid; m uuid; l uuid; q uuid; qq uuid;
begin
  select id into c from public.courses where code = 'VIS-101';
  if exists (select 1 from public.modules where course_id = c) then return; end if;
  insert into public.modules (course_id,position,title) values (c,1,'Understanding visas: types, purposes and decisions') returning id into m;
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,1,'How embassies decide','video','12m',true) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for How embassies decide. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,2,'Visitor, student, work and residency visas','video','18m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Visitor, student, work and residency visas. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,3,'Common reasons for refusal','video','15m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Common reasons for refusal. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,4,'Quiz: visa basics','quiz','5m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id) values (l,c);
  insert into public.quizzes (course_id,lesson_id,title,pass_mark) values (c,l,'Visa basics',70) returning id into q;
  insert into public.quiz_questions (quiz_id,position,prompt,options) values (q,1,'Which bank statement pattern is most likely to support a visitor visa application?','["A large, recent deposit right before applying", "Steady income and balance over several months", "A balance shown only on the day you apply", "Funds held in a friend’s account"]'::jsonb) returning id into qq;
  insert into public.quiz_answer_keys (question_id,correct_index) values (qq,1);
  insert into public.quiz_questions (quiz_id,position,prompt,options) values (q,2,'What should a sponsor letter include?','["Only the sponsor’s signature", "Relationship, commitment and the sponsor’s financial documents", "A photo of the sponsor", "Nothing: letters are optional everywhere"]'::jsonb) returning id into qq;
  insert into public.quiz_answer_keys (question_id,correct_index) values (qq,1);
  insert into public.modules (course_id,position,title) values (c,2,'Building your document file') returning id into m;
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,1,'The core document checklist','video','20m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for The core document checklist. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,2,'Ties to home: proving you will return','video','16m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Ties to home: proving you will return. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,3,'Travel history and itineraries','video','14m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Travel history and itineraries. Replace with the real lesson video and notes in the course builder.');
  insert into public.modules (course_id,position,title) values (c,3,'Proof of funds and financial documents') returning id into m;
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,1,'What a strong bank statement looks like','video','22m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for What a strong bank statement looks like. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,2,'Sponsors and supporting letters','video','15m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Sponsors and supporting letters. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,3,'Red flags to avoid','video','12m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Red flags to avoid. Replace with the real lesson video and notes in the course builder.');
  insert into public.modules (course_id,position,title) values (c,4,'Filling application forms without mistakes') returning id into m;
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,1,'Reading the form line by line','video','20m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Reading the form line by line. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,2,'Consistency across documents','video','14m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Consistency across documents. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,3,'Practice: a full sample form','video','30m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Practice: a full sample form. Replace with the real lesson video and notes in the course builder.');
  insert into public.modules (course_id,position,title) values (c,5,'Appointments, biometrics and interviews') returning id into m;
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,1,'Booking the earliest appointment','video','10m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Booking the earliest appointment. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,2,'What happens at the visa centre','video','12m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for What happens at the visa centre. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,3,'Mock interview questions','video','18m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Mock interview questions. Replace with the real lesson video and notes in the course builder.');
  insert into public.modules (course_id,position,title) values (c,6,'After submission: tracking, refusals and reapplying') returning id into m;
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,1,'Tracking your application','video','8m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Tracking your application. Replace with the real lesson video and notes in the course builder.');
  insert into public.lessons (module_id,course_id,position,title,kind,duration_label,is_preview) values (m,c,2,'Reading a refusal letter','video','14m',false) returning id into l;
  insert into public.lesson_content (lesson_id,course_id,body) values (l,c,'Lesson notes for Reading a refusal letter. Replace with the real lesson video and notes in the course builder.');
end $$;

insert into public.settings (key,value) values
  ('bank', '{"bank_name":"[BANK NAME]","account_name":"Flymatas Aviation Varsity","account_number":"[ACCOUNT NUMBER]","usd_note":"For dollar payments, contact us for domiciliary account details."}'),
  ('exchange', '{"usd_to_ngn":1600}'),
  ('payouts', '{"tutor_share_percent":70}'),
  ('contact', '{"email":"admin@flymatasvarsity.com","phones":["+234 703 322 1729","+234 813 322 1729"],"whatsapp":"+2347033221729"}')
on conflict (key) do nothing;

insert into public.blog_posts (slug,title,excerpt,tag,status,published_at,body) values
  ('how-to-start-a-course','How to start a course as a student','Register, pick a course, pay in naira or dollars and start learning in minutes.','How-to','published',now(),
   'Create a free account, open any course and choose Enrol. Pay by bank transfer, upload your receipt, and your course unlocks as soon as our team confirms the payment. You will get an email when it is ready.'),
  ('how-to-create-a-course','How to create your course as a tutor','Plan your modules, upload lessons, add quizzes and submit for review.','Tutors','published',now(),
   'Apply to teach from the Become an instructor page. Once approved, open the course builder, add modules and lessons, attach quizzes and submit the course for review. An admin checks it before it goes live.'),
  ('how-to-buy-a-course','How to buy a course on this website','Checkout, payment and where to find your course after paying.','Buying','published',now(),
   'At checkout, pick naira or dollars, apply a coupon if you have one and place your order. Transfer the total to the account shown, then upload your receipt. Confirmed courses appear under My courses.')
on conflict (slug) do nothing;
