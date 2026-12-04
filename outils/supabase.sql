-- ==========================================================================
-- Espace utilisateur : schéma de la base Supabase.
-- À exécuter une fois dans l'éditeur SQL du projet (SQL Editor > New query).
-- Le script peut être relancé sans risque : il ne supprime aucune donnée.
--
-- Deux tables, une ligne par utilisateur :
--   progression : modules de cours terminés et meilleurs scores aux exercices
--   parties     : la partie en cours du jeu de gestion
-- Chaque utilisateur ne peut lire et modifier que ses propres lignes (sécurité
-- au niveau des lignes). La suppression du compte efface tout, en cascade.
-- ==========================================================================

create table if not exists public.progression (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  modules text[] not null default '{}',
  scores jsonb not null default '{}'::jsonb,
  maj timestamptz not null default now(),
  constraint progression_taille check (cardinality(modules) <= 500 and pg_column_size(scores) < 65536)
);

create table if not exists public.parties (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  partie jsonb not null,
  maj timestamptz not null default now(),
  constraint parties_taille check (pg_column_size(partie) < 1048576)
);

alter table public.progression enable row level security;
alter table public.parties enable row level security;

-- Aucun accès sans connexion ; accès limité à ses propres lignes une fois connecté
revoke all on public.progression, public.parties from anon;
grant select, insert, update, delete on public.progression, public.parties to authenticated;

drop policy if exists "progression : ses propres données" on public.progression;
create policy "progression : ses propres données" on public.progression
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "parties : ses propres données" on public.parties;
create policy "parties : ses propres données" on public.parties
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Suppression du compte par l'utilisateur lui-même (droit à l'effacement).
-- La fonction s'exécute avec les droits de son propriétaire pour pouvoir
-- supprimer l'utilisateur ; elle ne peut supprimer que l'utilisateur connecté.
create or replace function public.supprimer_mon_compte()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Utilisateur non connecté';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.supprimer_mon_compte() from public, anon;
grant execute on function public.supprimer_mon_compte() to authenticated;
