-- Run after schema.sql. Re-runnable.
create table if not exists public.invitations (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 2 and 100),
 max_guests integer not null check (max_guests between 1 and 6),
 token_hash text not null unique check (char_length(token_hash)=64),
 active boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.rsvps add column if not exists invitation_id uuid references public.invitations(id);
create unique index if not exists rsvps_invitation_unique on public.rsvps(invitation_id);
alter table public.invitations enable row level security;
revoke all on public.invitations from anon, authenticated;
grant select,insert,update,delete on public.invitations to service_role;
create table if not exists public.qu_rate_limits (
 bucket text primary key, window_start timestamptz not null, hits integer not null
);
alter table public.qu_rate_limits enable row level security;
revoke all on public.qu_rate_limits from anon, authenticated;
grant select,insert,update,delete on public.qu_rate_limits to service_role;
create or replace function public.qu_rate_limit(p_key text,p_limit integer)
returns boolean language plpgsql security invoker set search_path=public as $$
declare n integer; v_time timestamptz:=date_trunc('minute',now());
begin
 insert into public.qu_rate_limits(bucket,window_start,hits) values(p_key,v_time,1)
 on conflict(bucket) do update set hits=case when qu_rate_limits.window_start<v_time then 1 else qu_rate_limits.hits+1 end,window_start=v_time
 returning hits into n;
 return n<=p_limit;
end $$;
revoke execute on function public.qu_rate_limit(text,integer) from public, anon, authenticated;
grant execute on function public.qu_rate_limit(text,integer) to service_role;
-- Atomic token verification, active state, cap and upsert: no TOCTOU between lookup and write.
create or replace function public.qu_invite_rsvp(p_hash text,p_attending text,p_count integer,p_message text)
returns boolean language plpgsql security invoker set search_path=public as $$
declare inv public.invitations%rowtype;
begin
 select * into inv from public.invitations where token_hash=p_hash and active=true for update;
 if not found or p_count>inv.max_guests then return false; end if;
 insert into public.rsvps(name,attending,count,message,invitation_id) values(inv.name,p_attending,p_count,p_message,inv.id)
 on conflict(invitation_id) do update set name=excluded.name,attending=excluded.attending,count=excluded.count,message=excluded.message,created_at=now();
 return true;
end $$;
revoke execute on function public.qu_invite_rsvp(text,text,integer,text) from public, anon, authenticated;
grant execute on function public.qu_invite_rsvp(text,text,integer,text) to service_role;
