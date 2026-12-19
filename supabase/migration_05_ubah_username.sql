-- Pengguna boleh mengganti username sendiri (tanpa bisa menyentuh kolom lain, mis. role).
-- Jalankan di Supabase SQL Editor.
create or replace function public.set_my_username(new_username text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  name text := lower(trim(new_username));
begin
  if auth.uid() is null then
    raise exception 'Belum login';
  end if;
  if name !~ '^[a-z0-9_]{3,20}$' then
    raise exception 'Username 3-20 karakter: huruf kecil, angka, atau _.';
  end if;
  if exists (select 1 from public.profiles where username = name and id <> auth.uid()) then
    raise exception 'Username sudah dipakai, coba yang lain.';
  end if;
  update public.profiles set username = name where id = auth.uid();
  return name;
end;
$$;

revoke all on function public.set_my_username(text) from public, anon;
grant execute on function public.set_my_username(text) to authenticated;

-- Login username+password: cari email auth milik username (email tidak ikut berubah
-- saat username diganti). Hanya untuk akun dengan email internal @laporjalan.app,
-- jadi email Google pengguna tidak pernah dibocorkan.
create or replace function public.login_email(p_username text)
returns text
language sql
security definer
set search_path = public, auth
stable
as $$
  select u.email
  from public.profiles p
  join auth.users u on u.id = p.id
  where p.username = lower(trim(p_username))
    and u.email like '%@laporjalan.app'
  limit 1;
$$;

revoke all on function public.login_email(text) from public;
grant execute on function public.login_email(text) to anon, authenticated;
