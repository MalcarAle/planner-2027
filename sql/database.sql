create table if not exists public.planner_data (
  user_id uuid not null references auth.users(id) on delete cascade,
  chave text not null check (char_length(chave) between 1 and 255),
  valor jsonb not null,
  atualizado_em timestamptz not null default now(),
  primary key (user_id, chave)
);
alter table public.planner_data enable row level security;
revoke all on public.planner_data from anon, authenticated;
grant select, insert, update, delete on public.planner_data to authenticated;
drop policy if exists planner_proprio_usuario on public.planner_data;
create policy planner_proprio_usuario on public.planner_data for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create or replace function public.atualizar_planner_timestamp() returns trigger language plpgsql set search_path = '' as $$
begin new.atualizado_em = now(); return new; end;
$$;
drop trigger if exists planner_timestamp on public.planner_data;
create trigger planner_timestamp before update on public.planner_data for each row execute function public.atualizar_planner_timestamp();
