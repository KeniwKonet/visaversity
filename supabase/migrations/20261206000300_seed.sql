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
