-- Upgrade after v1.2. Legacy base64 rows remain readable.
alter table public.qu_media add column if not exists storage_path text;
alter table public.qu_media add column if not exists pending boolean not null default false;
alter table public.qu_media drop constraint if exists qu_media_size_check;
alter table public.qu_media add constraint qu_media_size_check check(size between 1 and 100000000);
-- Storage schema is provided by Supabase, not vanilla Postgres/PGlite.
do $$ begin
 if to_regclass('storage.buckets') is not null then
  insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
  values ('tu-wedding-media','tu-wedding-media',false,100000000,array['image/jpeg','image/png','image/webp','video/mp4','audio/mpeg','audio/mp4'])
  on conflict(id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
 end if;
end $$;
-- Do not add public storage policies. Server signs access only for approved rows/owner.
