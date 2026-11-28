-- Apply after BerryPrep's baseline supabase/schema.sql.
begin;

set local standard_conforming_strings = on;

alter table public.custom_questions
  add column if not exists drop_name text,
  add column if not exists exam_month integer check (exam_month between 1 and 12),
  add column if not exists exam_year integer check (exam_year between 2000 and 2099),
  add column if not exists subtopic text,
  add column if not exists source_book text,
  add column if not exists source_page integer check (source_page > 0),
  add column if not exists source_item integer check (source_item > 0);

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
  add column if not exists difficulty text default 'Medium' check (difficulty in ('Easy', 'Medium', 'Hard')),
  add column if not exists source_book text;

alter table public.tests enable row level security;
revoke all on public.tests from public, anon, authenticated;
grant select on public.tests to anon, authenticated;
drop policy if exists berry_test_metadata_read on public.tests;
create policy berry_test_metadata_read on public.tests for select to anon, authenticated using (true);

create index if not exists berry_questions_collection_filters
  on public.custom_questions (drop_name, source_book, domain, difficulty);
create index if not exists berry_questions_exam_date
  on public.custom_questions (exam_year, exam_month, id) where exam_month is not null;
create index if not exists berry_tests_exam_date
  on public.tests (exam_year, exam_month, id);

create or replace function berry_private.drop_codename(month_number integer)
returns text language sql immutable strict set search_path = ''
as $$
  select (array['Drop Jacobian', 'Drop Factorial', 'Drop Pi', 'Drop Axiom', 'Drop Mean', 'Drop Juxtapose',
    'Drop Jordan', 'Drop Asymptote', 'Drop Sigma', 'Drop Octant', 'Drop Nabla', 'Drop Delta'])[month_number];
$$;
revoke all on function berry_private.drop_codename(integer) from public, anon, authenticated;

with legacy as (
  select id, regexp_match(title,
    '^(?:Drop[[:space:]]+)?(January|February|March|April|May|June|July|August|September|October|November|December)(?:[[:space:]]+(?:US|International))?(?:[[:space:]]+(20[0-9]{2}))?(?=$|[[:space:]·:–-])', 'i') as parts
  from public.tests
)
update public.tests t
set exam_month = coalesce(t.exam_month, array_position(array['january','february','march','april','may','june','july','august','september','october','november','december'], lower(legacy.parts[1]))),
    exam_year = coalesce(t.exam_year, legacy.parts[2]::integer)
from legacy where t.id = legacy.id and legacy.parts is not null;

update public.tests
set drop_name = berry_private.drop_codename(exam_month),
    title = regexp_replace(title,
      '^(?:Drop[[:space:]]+)?(January|February|March|April|May|June|July|August|September|October|November|December)(?:[[:space:]]+(?:US|International))?(?:[[:space:]]+20[0-9]{2})?(?=$|[[:space:]·:–-])',
      berry_private.drop_codename(exam_month), 'i')
where exam_month between 1 and 12;

update public.custom_questions
set drop_name = berry_private.drop_codename(exam_month)
where exam_month between 1 and 12 and drop_name is distinct from berry_private.drop_codename(exam_month);

insert into public.tests (id, title, exam_month, exam_year, question_count, module_count, difficulty, source_book)
values
  ('test-4', 'Drop Asymptote · Practice 1', 8, 2025, 44, 2, 'Medium', 'BerryPrep'),
  ('test-6', 'Drop Sigma · Practice 1', 9, 2026, 44, 2, 'Medium', 'BerryPrep'),
  ('test-5', 'Drop Octant · Practice 1', 10, 2026, 44, 2, 'Medium', 'BerryPrep'),
  ('test-2', 'Drop Nabla · Practice 1', 11, 2026, 44, 2, 'Medium', 'BerryPrep'),
  ('test-3', 'Drop Nabla · Practice 2', 11, 2026, 44, 2, 'Medium', 'BerryPrep'),
  ('test-1', 'Drop Delta · Practice 1', 12, 2026, 44, 2, 'Medium', 'BerryPrep')
on conflict (id) do update set
  title = excluded.title, exam_month = excluded.exam_month, exam_year = excluded.exam_year,
  question_count = excluded.question_count, module_count = excluded.module_count,
  difficulty = excluded.difficulty, source_book = excluded.source_book;

update public.tests
set drop_name = berry_private.drop_codename(exam_month)
where exam_month between 1 and 12 and drop_name is distinct from berry_private.drop_codename(exam_month);

insert into public.custom_questions (
  id, domain, difficulty, type, prompt, choices, answer, explanation,
  drop_name, exam_month, exam_year, subtopic, source_book, source_page, source_item
)
values
  ('book-v2-p14-26', 'Algebra', 'Medium', 'spr', 'If $8+\frac{9(6-x)}{4}=\frac{7(6-x)}{3}$, what is the value of $6-x$?', null, '96', array['Let $u=6-x$. Then $8=\left(\frac73-\frac94\right)u=\frac{u}{12}$.', 'Multiply by $12$ to obtain $u=96$.'], 'Drop Pi', 3, 2024, 'Linear equations in one variable', 'Mathbook v2.0', 14, 26),
  ('book-v2-p14-28', 'Advanced Math', 'Easy', 'spr', 'The expression $(5x^3-2)-(-6x^3+3)$ is equivalent to $bx^3-5$. What is $b$?', null, '11', array['Distribute the minus sign to get $5x^3-2+6x^3-3$.', 'Combine like terms: $11x^3-5$. Thus $b=11$.'], 'Drop Mean', 5, 2024, 'Equivalent expressions', 'Mathbook v2.0', 14, 28),
  ('book-v2-p20-60', 'Problem-Solving & Data Analysis', 'Medium', 'mcq', 'One gallon of sealant costs $23$ dollars and covers $250$ square feet. A deck has area $d$ square feet. Which equation gives the cost $c$, in dollars, of covering it twice?', array['$c=\frac{250d}{23}$', '$c=\frac{500d}{23}$', '$c=23\left(\frac{d}{125}\right)$', '$c=23\left(\frac{d}{250}\right)$'], '2', array['Two coats require coverage of $2d$ square feet, or $\frac{2d}{250}=\frac{d}{125}$ gallons.', 'Multiply the number of gallons by $23$ dollars per gallon.'], 'Drop Nabla', 11, 2024, 'Ratios, rates, and proportions', 'Mathbook v2.0', 20, 60),
  ('book-v2-p21-61', 'Algebra', 'Medium', 'mcq', 'If $PC=N(44-C)$, which expression gives $C$ for distinct positive $P$ and $N$?', array['$\frac{C(N+P)}{N}$', '$\frac{PC}{44-C}$', '$\frac{44N}{N+P}$', '$\frac{44N}{P+1}$'], '2', array['Distribute and collect $C$ terms: $PC=44N-NC$, so $(P+N)C=44N$.', 'Divide by the positive quantity $P+N$.'], 'Drop Delta', 12, 2024, 'Linear equations in one variable', 'Mathbook v2.0', 21, 61),
  ('book-v3-p14-6', 'Algebra', 'Medium', 'mcq', 'If $|16-2x|=58$, which of the following is a possible value of $8-x$?', array['$0$', '$8$', '$29$', '$42$'], '2', array['Factor $16-2x=2(8-x)$, so $2|8-x|=58$.', 'Then $8-x=29$ or $8-x=-29$. The only listed value is $29$.'], 'Drop Asymptote', 8, 2025, 'Linear equations in one variable', 'Mathbook v3.0', 14, 6),
  ('book-v3-p49-5', 'Advanced Math', 'Easy', 'mcq', 'Which expression is equivalent to $v^4-450v^3$?', array['$(v^2-45)(v^2-10)$', '$(v^2+45)(v^2-10)$', '$v^3(v+450)$', '$v^3(v-450)$'], '3', array['Both terms are divisible by $v^3$. Their quotients are $v$ and $-450$.', 'Factoring gives $v^3(v-450)$.'], 'Drop Sigma', 9, 2025, 'Equivalent expressions', 'Mathbook v3.0', 49, 5),
  ('book-hard-p10-18', 'Algebra', 'Hard', 'spr', 'The system below has exactly one solution. What value can the constant $w$ not equal?
$$-32x+18y+150=15y+4x$$
$$52+\frac{w}{3}x+18y=-32$$', null, '-648', array['The first equation simplifies to $-12x+y=-50$, and the second to $\frac{w}{3}x+18y=-84$.', 'Multiply the first equation by $18$ to match the $y$ coefficient. Its $x$ coefficient becomes $-216$ and its right side becomes $-900$.', 'Equal $x$ coefficients would yield inconsistent equations. Solve $w/3=-216$ to get the excluded value $-648$.'], 'Drop Elite Hard', null, null, 'Systems of two linear equations', 'Hard Book v1.0', 10, 18),
  ('book-hard-p18-2', 'Advanced Math', 'Hard', 'spr', 'The roots of $x^2+12x+35=0$ are $r<s$. The roots of $x^2+12x+27=0$ are $t<u$. A third equation, $x^2+24x+c=0$, has roots $r+u$ and $s+t$. What is $c$?', null, '140', array['Factoring the first two equations gives $(r,s)=(-7,-5)$ and $(t,u)=(-9,-3)$.', 'The new roots are $-7-3=-10$ and $-5-9=-14$.', 'The constant term of a monic quadratic is the product of its roots, so $c=(-10)(-14)=140$.'], 'Drop Elite Hard', null, null, 'Quadratic equations', 'Hard Book v1.0', 18, 2),
  ('book-hard-p48-9', 'Geometry & Trigonometry', 'Hard', 'mcq', 'A right circular cylinder has radius $r$ and height $h$. A second right circular cylinder has $576$ times the volume of the first. Which pair can be the second cylinder’s radius $R$ and height $H$?', array['$R=9r, H=8h$', '$R=9r, H=64h$', '$R=8r, H=9h$', '$R=64r, H=9h$'], '2', array['By $V=\pi r^2h$, the ratio of the volumes is $(R/r)^2(H/h)$.', 'The third choice gives $8^2\cdot9=576$. The other choices give $648$, $5184$, and $36864$.'], 'Drop Elite Hard', null, null, 'Area and volume', 'Hard Book v1.0', 48, 9),
  ('book-hard-p74-3', 'Problem-Solving & Data Analysis', 'Hard', 'spr', 'In a survey, the number of undergraduates was $7450\%$ of the number of postdoctoral researchers. The $3576$ graduate students surveyed were $24\%$ of the number of undergraduates. What was the total number of undergraduates and postdoctoral researchers surveyed?', null, '15100', array['Let $U$ be the number of undergraduates. Since $0.24U=3576$, $U=14900$.', 'The number of postdoctoral researchers was $14900/74.5=200$.', 'Add the two counts: $14900+200=15100$.'], 'Drop Elite Hard', null, null, 'Percentages', 'Hard Book v1.0', 74, 3)
on conflict (id) do nothing;

create or replace function public.berry_question_catalog_v5()
returns table (
  id text, domain text, difficulty text, type text, prompt text, choices text[], diagram text,
  image_url text, figure_alt text, graph jsonb, drop_name text, exam_month integer, exam_year integer,
  subtopic text, source_book text, source_page integer, source_item integer
)
language sql stable security definer set search_path = ''
as $$
  select q.id, q.domain, q.difficulty, q.type, q.prompt, q.choices, q.diagram, q.image_url, q.figure_alt, q.graph,
    q.drop_name, q.exam_month, q.exam_year, q.subtopic, q.source_book, q.source_page, q.source_item
  from public.custom_questions q
  where (select auth.uid()) is not null
  order by q.exam_year asc nulls last, q.exam_month asc nulls last, q.created_at, q.id;
$$;

revoke all on function public.berry_question_catalog_v5() from public, anon, authenticated;
grant execute on function public.berry_question_catalog_v5() to authenticated;
grant insert (drop_name, exam_month, exam_year, subtopic, source_book, source_page, source_item),
  update (drop_name, exam_month, exam_year, subtopic, source_book, source_page, source_item)
  on public.custom_questions to authenticated;

commit;
