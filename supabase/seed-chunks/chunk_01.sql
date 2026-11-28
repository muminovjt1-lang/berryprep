-- Apply after the BerryPrep baseline schema. The separate seed is also a bundled migration.
begin;

alter table public.custom_questions
  add column if not exists drop_name text,
  add column if not exists exam_month integer check (exam_month between 1 and 12),
  add column if not exists exam_year integer check (exam_year between 2000 and 2099),
  add column if not exists subtopic text,
  add column if not exists source_book text,
  add column if not exists source_page integer check (source_page > 0),
  add column if not exists source_item integer check (source_item > 0),
  add column if not exists source_crop text check (source_crop ~ '^/mathbook-items/book-[a-z0-9-]+\.webp$'),
  add column if not exists accepted_answers text[];

create table if not exists public.tests (
  id text primary key,
  title text not null
);
alter table public.tests
  add column if not exists drop_name text,
  add column if not exists exam_month integer check (exam_month between 1 and 12),
  add column if not exists exam_year integer check (exam_year between 2000 and 2099),
  add column if not exists question_count integer check (question_count > 0),
  add column if not exists module_count integer check (module_count between 1 and 2),
  add column if not exists difficulty text default 'Medium',
  add column if not exists source_book text,
  add column if not exists archived boolean not null default false;

alter table public.tests enable row level security;
revoke all on public.tests from public, anon, authenticated;
grant select on public.tests to anon, authenticated;
drop policy if exists berry_test_metadata_read on public.tests;
create policy berry_test_metadata_read on public.tests for select to anon, authenticated using (true);

create table if not exists berry_private.mathbook_source_items (
  source_id text primary key,
  canonical_question_id text,
  edition text not null,
  source_page integer,
  source_item integer not null,
  subtopic text not null,
  domain text not null,
  exam_month integer,
  exam_year integer,
  source_exam_label text,
  answer_key text,
  extracted_text text,
  crop_path text,
  fingerprint text,
  status text not null check (status in ('ready', 'curated', 'duplicate', 'needs_review', 'key_only'))
);
alter table berry_private.mathbook_source_items enable row level security;
revoke all on berry_private.mathbook_source_items from public, anon, authenticated;

create table if not exists berry_private.mathbook_test_slots (
  test_id text not null references public.tests(id) on delete cascade,
  track text not null check (track in ('first', 'easy', 'hard')),
  ordinal integer not null check (ordinal between 1 and 22),
  question_id text not null,
  primary key (test_id, track, ordinal),
  unique (test_id, track, question_id)
);
alter table berry_private.mathbook_test_slots enable row level security;
revoke all on berry_private.mathbook_test_slots from public, anon, authenticated;

create index if not exists berry_questions_collection_filters
  on public.custom_questions (drop_name, source_book, domain, difficulty);
create index if not exists berry_questions_exam_date
  on public.custom_questions (exam_year, exam_month, id) where exam_month is not null;
create index if not exists berry_tests_exam_date on public.tests (exam_year, exam_month, id);
create index if not exists berry_attempts_week on public.question_attempts
  (created_at desc, user_id, question_id, id desc) include (is_correct);

create or replace function berry_private.drop_codename(month_number integer)
returns text language sql immutable strict set search_path = ''
as $$
  select (array['Drop Jacobian','Drop Factorial','Drop Pi','Drop Axiom','Drop Mean','Drop Juxtapose',
    'Drop Jordan','Drop Axis','Drop Sigma','Drop Octant','Drop Node','Drop Delta'])[month_number];
$$;
revoke all on function berry_private.drop_codename(integer) from public, anon, authenticated;

with legacy as (
  select id, regexp_match(title,
    '^(?:Drop[[:space:]]+)?(January|February|March|April|May|June|July|August|September|October|November|December)(?:[[:space:]]+(?:US|International))?(?:[[:space:]]+(20[0-9]{2}))?(?=$|[[:space:]·:–-])','i') as parts
  from public.tests
)
update public.tests t
set exam_month = coalesce(t.exam_month, array_position(array['january','february','march','april','may','june','july','august','september','october','november','december'], lower(legacy.parts[1]))),
    exam_year = coalesce(t.exam_year, legacy.parts[2]::integer)
from legacy where t.id = legacy.id and legacy.parts is not null;

update public.tests
set drop_name = berry_private.drop_codename(exam_month),
    title = regexp_replace(title,
      '^(?:(?:Drop[[:space:]]+)?(?:January|February|March|April|May|June|July|August|September|October|November|December)(?:[[:space:]]+(?:US|International))?(?:[[:space:]]+20[0-9]{2})?|Drop[[:space:]]+(?:Nabla|Asymptote))(?=$|[[:space:]·:–-])',
      berry_private.drop_codename(exam_month), 'i'),
    archived = archived or id ~ '^test-[1-6]$'
where exam_month between 1 and 12;

update public.custom_questions
set drop_name = berry_private.drop_codename(exam_month)
where exam_month between 1 and 12 and drop_name is distinct from berry_private.drop_codename(exam_month);

grant insert (drop_name, exam_month, exam_year, subtopic, source_book, source_page, source_item),
  update (drop_name, exam_month, exam_year, subtopic, source_book, source_page, source_item)
  on public.custom_questions to authenticated;

create or replace function public.berry_question_catalog_v6()
returns table (
  id text, domain text, difficulty text, type text, prompt text, choices text[], diagram text,
  image_url text, figure_alt text, graph jsonb, drop_name text, exam_month integer, exam_year integer,
  subtopic text, source_book text, source_page integer, source_item integer, source_crop text
)
language sql stable security definer set search_path = ''
as $$
  select q.id, q.domain, q.difficulty, q.type, q.prompt, q.choices, q.diagram, q.image_url, q.figure_alt, q.graph,
    q.drop_name, q.exam_month, q.exam_year, q.subtopic, q.source_book, q.source_page, q.source_item, q.source_crop
  from public.custom_questions q
  where (select auth.uid()) is not null
  order by q.exam_year asc nulls last, q.exam_month asc nulls last, q.created_at, q.id;
$$;
revoke all on function public.berry_question_catalog_v6() from public, anon, authenticated;
grant execute on function public.berry_question_catalog_v6() to authenticated;

create or replace function berry_private.grade_numeric_aliases()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if not new.is_correct and exists (
    select 1 from public.custom_questions q cross join lateral unnest(q.accepted_answers) alias(value)
    where q.id = new.question_id and q.type = 'spr' and berry_private.answer_correct('spr', alias.value, new.response)
  ) then
    new.is_correct := true;
    if new.feedback is not null then
      new.feedback := jsonb_set(new.feedback, '{isCorrect}', 'true'::jsonb);
    end if;
  end if;
  return new;
end;
$$;
revoke all on function berry_private.grade_numeric_aliases() from public, anon, authenticated;
drop trigger if exists berry_grade_numeric_aliases on public.question_attempts;
create trigger berry_grade_numeric_aliases before insert on public.question_attempts
for each row execute function berry_private.grade_numeric_aliases();

create or replace function public.berry_weekly_top_solvers_v2()
returns table ("position" bigint, solved bigint, accuracy integer, is_you boolean)
language sql stable security definer set search_path = ''
as $$
  with latest as (
    select distinct on (a.user_id, a.question_id) a.user_id, a.is_correct
    from public.question_attempts a
    join public.profiles p on p.id = a.user_id and p.role = 'student'
    join auth.users u on u.id = p.id and u.email_confirmed_at is not null
    where (select auth.uid()) is not null
      and u.email is not null
      and u.email !~* '@(example\.(com|org|net)|[^@]+\.test|[^@]+\.invalid)$'
      and coalesce(to_jsonb(u)->'raw_app_meta_data'->>'system_account','false') <> 'true'
      and a.created_at >= (date_trunc('week', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent')
    order by a.user_id, a.question_id, a.created_at desc, a.id desc
  ), totals as (
    select user_id, count(*) filter (where is_correct) as solved,
      round(100.0 * count(*) filter (where is_correct) / count(*))::integer as accuracy
    from latest group by user_id having bool_or(is_correct)
  )
  select rank() over (order by solved desc, accuracy desc), solved, accuracy, user_id = (select auth.uid())
  from totals order by solved desc, accuracy desc, user_id limit 5;
$$;
revoke all on function public.berry_weekly_top_solvers_v2() from public, anon, authenticated;
grant execute on function public.berry_weekly_top_solvers_v2() to authenticated;

create or replace function public.berry_admin_account_activity(account_ids uuid[])
returns table (user_id uuid, solved bigint, last_active timestamptz)
language plpgsql stable security invoker set search_path = ''
as $$
begin
  if not public.berry_is_admin() then
    raise exception 'Admin access required' using errcode = '42501';
  end if;
  if coalesce(cardinality(account_ids), 0) > 50 then
    raise exception 'Too many accounts' using errcode = '22023';
  end if;
  return query
    select target.id, count(distinct a.question_id) filter (where a.is_correct), max(a.created_at)
    from (select distinct id from unnest(account_ids) as selected(id)) target
    left join public.question_attempts a on a.user_id = target.id
    group by target.id;
end;
$$;
revoke all on function public.berry_admin_account_activity(uuid[]) from public, anon, authenticated;
grant execute on function public.berry_admin_account_activity(uuid[]) to authenticated;


set local standard_conforming_strings = on;

commit;
