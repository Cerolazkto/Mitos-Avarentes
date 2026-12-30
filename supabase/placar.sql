-- Placar do campeonato (página /placar/). Cole no SQL Editor do Supabase.
-- ANTES de clicar em Run, troque a senha na linha abaixo (mínimo de 8 caracteres).
-- Só quem souber essa senha consegue marcar os placares; quem tem o link só assiste.
-- Pode rodar de novo quando quiser, por exemplo para trocar a senha.
-- Não mexe nas tabelas mitos_* e não apaga placares.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.placar_docs (
  col text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (col, id)
);
-- Guarda só o embaralhado (hash) da senha. Sem policy: ninguém lê pela internet.
create table if not exists public.placar_senha (
  um boolean primary key default true check (um),
  hash text not null
);

do $$
declare senha text := 'TROQUE-ESTA-SENHA';   -- <<< sua senha aqui, entre as aspas
begin
  if senha = 'TROQUE-ESTA-SENHA' or length(senha) < 8 then
    raise exception 'Troque a senha no arquivo antes de rodar (mínimo de 8 caracteres).';
  end if;
  insert into public.placar_senha (um, hash) values (true, extensions.crypt(senha, extensions.gen_salt('bf', 10)))
  on conflict (um) do update set hash = excluded.hash;
end $$;

-- Todo mundo lê o placar; ninguém grava direto na tabela.
alter table public.placar_docs enable row level security;
alter table public.placar_senha enable row level security;
revoke all on public.placar_docs, public.placar_senha from anon, authenticated;
grant select on public.placar_docs to anon;
drop policy if exists "placar publico" on public.placar_docs;
create policy "placar publico" on public.placar_docs for select to anon using (true);

create or replace function public.placar_conferir(senha text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.placar_senha s where s.hash = extensions.crypt($1, s.hash));
$$;

-- Grava (ou apaga, quando valor é nulo) um pedaço do placar, conferindo a senha.
create or replace function public.placar_salvar(senha text, colecao text, doc text, valor jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.placar_conferir(senha) then
    raise exception 'senha incorreta' using errcode = '28P01';
  end if;
  if colecao not in ('matches', 'camp', 'entry') or doc !~ '^[A-Za-z0-9_-]{1,80}$' or length(valor::text) > 60000 then
    raise exception 'placar invalido' using errcode = '22023';
  end if;
  if valor is null or jsonb_typeof(valor) = 'null' then
    delete from public.placar_docs d where d.col = colecao and d.id = doc;
  else
    insert into public.placar_docs as d (col, id, data) values (colecao, doc, valor)
    on conflict (col, id) do update set data = excluded.data, updated_at = now();
  end if;
end $$;
revoke all on function public.placar_conferir(text), public.placar_salvar(text, text, text, jsonb) from public, authenticated;
grant execute on function public.placar_conferir(text), public.placar_salvar(text, text, text, jsonb) to anon;

-- Tempo real para quem está assistindo.
do $$ begin
  alter publication supabase_realtime add table public.placar_docs;
exception when duplicate_object then null; end $$;
