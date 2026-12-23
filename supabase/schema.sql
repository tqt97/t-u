create table if not exists public.rsvps (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 2 and 100),
 attending text not null check (attending in ('yes','no')),
 count integer not null check ((attending='yes' and count between 1 and 6) or (attending='no' and count=0)),
 message text not null default '' check (char_length(message)<=500),
 created_at timestamptz not null default now()
);
create table if not exists public.wishes (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 2 and 100),
 message text not null check (char_length(message) between 3 and 500),
 approved boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.rsvps enable row level security;
alter table public.wishes enable row level security;
revoke all on public.rsvps, public.wishes from anon, authenticated;
grant select, insert, update, delete on public.rsvps, public.wishes to service_role;
