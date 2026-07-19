-- Nabd — schéma Supabase (Postgres)
-- À exécuter dans l'éditeur SQL du projet Supabase (Dashboard > SQL Editor).

create extension if not exists "pgcrypto";

-- ────────────────────────────────────────────────────────────
-- profils
-- ────────────────────────────────────────────────────────────
create table if not exists profils (
  id uuid primary key references auth.users (id) on delete cascade,
  telephone text,
  notif_email boolean not null default true,
  notif_sms boolean not null default true
);

alter table profils enable row level security;

create policy "Un utilisateur gère son propre profil"
  on profils for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Crée automatiquement une ligne profils à l'inscription.
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into profils (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ────────────────────────────────────────────────────────────
-- horses
-- ────────────────────────────────────────────────────────────
create table if not exists horses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  nom text not null,
  race text,
  age int,
  proprietaire text,
  photo_url text,
  sensor_horse_id text not null,
  -- dernier niveau (NORMAL/SURVEILLANCE/ALERTE) pour lequel une notification a
  -- déjà été envoyée : évite de spammer à chaque poll du service IA (section 7).
  dernier_niveau_notifie text not null default 'NORMAL'
    check (dernier_niveau_notifie in ('NORMAL', 'SURVEILLANCE', 'ALERTE')),
  created_at timestamptz not null default now()
);

-- Si la table existe déjà depuis une exécution précédente de ce script :
alter table horses add column if not exists dernier_niveau_notifie text not null default 'NORMAL'
  check (dernier_niveau_notifie in ('NORMAL', 'SURVEILLANCE', 'ALERTE'));

create index if not exists horses_user_id_idx on horses (user_id);

alter table horses enable row level security;

create policy "Un utilisateur gère ses propres chevaux"
  on horses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ────────────────────────────────────────────────────────────
-- alertes
-- ────────────────────────────────────────────────────────────
create table if not exists alertes (
  id uuid primary key default gen_random_uuid(),
  horse_id uuid not null references horses (id) on delete cascade,
  niveau text not null check (niveau in ('NORMAL', 'SURVEILLANCE', 'ALERTE')),
  message text,
  canal text not null check (canal in ('email', 'sms', 'les_deux')),
  envoye_at timestamptz not null default now(),
  accuse_reception boolean not null default false
);

create index if not exists alertes_horse_id_idx on alertes (horse_id);

alter table alertes enable row level security;

create policy "Un utilisateur gère les alertes de ses propres chevaux"
  on alertes for all
  using (
    exists (
      select 1 from horses
      where horses.id = alertes.horse_id
      and horses.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from horses
      where horses.id = alertes.horse_id
      and horses.user_id = auth.uid()
    )
  );
