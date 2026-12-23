-- Run after schema and migration-v1.1. Re-runnable.
create table if not exists public.qu_settings(id integer primary key check(id=1),data jsonb not null,updated_at timestamptz default now());
create table if not exists public.qu_media(id uuid primary key default gen_random_uuid(),name text not null,mime text not null check(mime in ('image/jpeg','image/png','image/webp','video/mp4','audio/mpeg','audio/mp4')),size integer not null check(size between 1 and 2000000),content text not null,wall boolean not null default false,approved boolean not null default false,caption text not null default '',created_at timestamptz default now());
create table if not exists public.qu_tables(id uuid primary key default gen_random_uuid(),name text not null unique,capacity integer not null check(capacity between 1 and 30));
create table if not exists public.qu_guest_ops(invitation_id uuid primary key references public.invitations(id) on delete cascade,segment text not null default 'Chưa phân nhóm',table_id uuid references public.qu_tables(id) on delete set null,checked_in integer not null default 0 check(checked_in between 0 and 6));
create table if not exists public.qu_audit(id uuid primary key default gen_random_uuid(),action text not null,role text not null,created_at timestamptz default now());
create table if not exists public.qu_analytics(id uuid primary key default gen_random_uuid(),event text not null,value numeric not null default 1,created_at timestamptz default now());
alter table public.qu_settings enable row level security;
alter table public.qu_media enable row level security;
alter table public.qu_tables enable row level security;
alter table public.qu_guest_ops enable row level security;
alter table public.qu_audit enable row level security;
alter table public.qu_analytics enable row level security;
revoke all on public.qu_settings,public.qu_media,public.qu_tables,public.qu_guest_ops,public.qu_audit,public.qu_analytics from anon,authenticated;
grant select,insert,update,delete on public.qu_settings,public.qu_media,public.qu_tables,public.qu_guest_ops,public.qu_audit,public.qu_analytics to service_role;
create or replace function public.qu_assign_table(p_inv uuid,p_table uuid,p_segment text)
returns boolean language plpgsql security invoker set search_path=public as $$
declare cap int; used int; max_people int;
begin
 -- Serialize assignment to enforce reserved capacity even under concurrent operations.
 perform pg_advisory_xact_lock(1202027);
 select max_guests into max_people from invitations where id=p_inv and active=true;
 if not found then return false; end if;
 if p_table is not null then
  select capacity into cap from qu_tables where id=p_table for update;
  if not found then return false; end if;
  select coalesce(sum(i.max_guests),0) into used from qu_guest_ops o join invitations i on i.id=o.invitation_id where o.table_id=p_table and o.invitation_id<>p_inv ;
  if used+max_people>cap then return false; end if;
 end if;
 insert into qu_guest_ops(invitation_id,table_id,segment) values(p_inv,p_table,p_segment)
 on conflict(invitation_id) do update set table_id=excluded.table_id,segment=excluded.segment;
 return true;
end $$;
create or replace function public.qu_checkin(p_hash text,p_count int)
returns jsonb language plpgsql security invoker set search_path=public as $$
declare inv invitations%rowtype; prior int; tname text;
begin
 select * into inv from invitations where token_hash=p_hash and active=true for update;
 if not found then return jsonb_build_object('ok',false,'error','Thiệp không hợp lệ'); end if;
 if p_count<1 or p_count>inv.max_guests then return jsonb_build_object('ok',false,'error','Vượt giới hạn khách'); end if;
 insert into qu_guest_ops(invitation_id) values(inv.id) on conflict do nothing;
 select o.checked_in,t.name into prior,tname from qu_guest_ops o left join qu_tables t on t.id=o.table_id where o.invitation_id=inv.id;
 if prior>0 then return jsonb_build_object('ok',false,'error','Đã check-in','name',inv.name,'count',prior,'table',tname); end if;
 update qu_guest_ops set checked_in=p_count where invitation_id=inv.id;
 return jsonb_build_object('ok',true,'name',inv.name,'count',p_count,'table',tname);
end $$;
revoke execute on function public.qu_assign_table(uuid,uuid,text),public.qu_checkin(text,int) from public,anon,authenticated;
grant execute on function public.qu_assign_table(uuid,uuid,text),public.qu_checkin(text,int) to service_role;
create or replace function public.qu_import_guests(p_rows jsonb)
returns boolean language plpgsql security invoker set search_path=public as $$
declare item jsonb; n int;
begin
 n:=jsonb_array_length(p_rows);
 if n<1 or n>250 then return false; end if;
 for item in select * from jsonb_array_elements(p_rows) loop
  insert into invitations(id,name,max_guests,token_hash) values((item->>'id')::uuid,item->>'name',(item->>'max_guests')::int,item->>'token_hash');
  insert into qu_guest_ops(invitation_id,segment) values((item->>'id')::uuid,item->>'segment');
 end loop;
 return true;
end $$;
revoke execute on function public.qu_import_guests(jsonb) from public,anon,authenticated;
grant execute on function public.qu_import_guests(jsonb) to service_role;
