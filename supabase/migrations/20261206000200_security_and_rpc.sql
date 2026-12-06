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
