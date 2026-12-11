-- Cole este arquivo no SQL Editor do Supabase e clique em Run.
create table if not exists public.fichas (
  room_id text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (room_id, id)
);

alter table public.fichas enable row level security;

-- A extensão não tem login próprio: qualquer pessoa com a chave pública pode ler e gravar.
-- É a mesma confiança que os metadados da sala já tinham. Não guarde segredos nas fichas.
drop policy if exists "fichas leitura" on public.fichas;
drop policy if exists "fichas escrita" on public.fichas;
create policy "fichas leitura" on public.fichas for select to anon using (true);
create policy "fichas escrita" on public.fichas for all to anon using (true) with check (true);

-- Avisos em tempo real quando outra pessoa da mesa salva uma ficha.
do $$ begin
  alter publication supabase_realtime add table public.fichas;
exception when duplicate_object then null; end $$;
