begin;

-- PostgREST verifies the access token. The database supplies the attempt owner
-- and the existing attempt trigger still validates and grades the response.
create or replace function public.berry_record_practice_attempt(
  question text, submitted text, duration integer, submission_id uuid
) returns boolean
language plpgsql security invoker set search_path = ''
as $$
declare
  owner_id uuid := auth.uid();
begin
  if owner_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  insert into public.question_attempts (user_id, question_id, response, time_spent_seconds, request_id)
  values (owner_id, question, submitted, duration, submission_id)
  on conflict (user_id, request_id, question_id) do nothing;

  if not exists (
    select 1 from public.question_attempts
    where user_id = owner_id and question_id = question and request_id = submission_id and response = submitted
  ) then
    raise exception 'Submission ID is already in use' using errcode = 'PT409';
  end if;
  return true;
end;
$$;
revoke all on function public.berry_record_practice_attempt(text,text,integer,uuid) from public, anon, authenticated;
grant execute on function public.berry_record_practice_attempt(text,text,integer,uuid) to authenticated;

commit;
