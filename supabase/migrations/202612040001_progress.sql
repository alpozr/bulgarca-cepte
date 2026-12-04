create table public.learning_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  revision integer not null default 1 check (revision > 0),
  progress jsonb not null check (jsonb_typeof(progress) = 'object')
);

alter table public.learning_progress enable row level security;

revoke all on public.learning_progress from anon, authenticated;
grant select, insert, update on public.learning_progress to authenticated;

create policy "Read own learning progress" on public.learning_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Create own learning progress" on public.learning_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own learning progress" on public.learning_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- A receipt makes an upload safe to retry if the response was lost.
create table public.learning_progress_writes (
  user_id uuid not null references auth.users (id) on delete cascade,
  write_id uuid not null,
  primary key (user_id, write_id)
);
alter table public.learning_progress_writes enable row level security;
revoke all on public.learning_progress_writes from anon, authenticated;
grant select, insert on public.learning_progress_writes to authenticated;
create policy "Read own write receipts" on public.learning_progress_writes
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Create own write receipts" on public.learning_progress_writes
  for insert to authenticated with check ((select auth.uid()) = user_id);

create function public.save_learning_progress(
  expected_revision integer, next_progress jsonb, operation_id uuid
) returns boolean language plpgsql security invoker set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  saved boolean;
begin
  if owner_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if exists (
    select 1 from public.learning_progress_writes
    where user_id = owner_id and write_id = operation_id
  ) then
    return true;
  end if;
  if expected_revision = 0 then
    insert into public.learning_progress (user_id, progress)
    values (owner_id, next_progress)
    on conflict (user_id) do nothing returning true into saved;
  else
    update public.learning_progress
    set progress = next_progress, revision = revision + 1
    where user_id = owner_id and revision = expected_revision
    returning true into saved;
  end if;
  if not coalesce(saved, false) then
    return exists (
      select 1 from public.learning_progress_writes
      where user_id = owner_id and write_id = operation_id
    );
  end if;
  insert into public.learning_progress_writes (user_id, write_id)
    values (owner_id, operation_id);
  return true;
end;
$$;
revoke execute on function public.save_learning_progress(integer, jsonb, uuid) from public, anon;
grant execute on function public.save_learning_progress(integer, jsonb, uuid) to authenticated;
