-- Nama tampilan (username) bebas & boleh sama; nama login (login_name) tetap unik.
-- Jalankan di Supabase SQL Editor.

alter table public.profiles add column if not exists login_name text;
update public.profiles set login_name = username where login_name is null;
alter table public.profiles alter column login_name set not null;
create unique index if not exists profiles_login_name_key on public.profiles (login_name);

-- Lepas aturan unik & format ketat pada username (kini hanya nama tampilan).
do $$
declare c record;
begin
  for c in
    select con.conname
    from pg_constraint con
    join pg_attribute a on a.attrelid = con.conrelid and a.attnum = any (con.conkey)
    where con.conrelid = 'public.profiles'::regclass
      and a.attname = 'username'
      and con.contype in ('u', 'c')
  loop
    execute format('alter table public.profiles drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.profiles
  add constraint username_display check (char_length(btrim(username)) between 3 and 30);

-- Akun baru: nama login unik otomatis, nama tampilan sama di awal.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base text;
  candidate text;
begin
  base := lower(coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1), 'user'));
  base := regexp_replace(base, '[^a-z0-9_]', '_', 'g');
  base := left(base, 20);
  if char_length(base) < 3 then
    base := rpad(base, 3, '_');
  end if;

  candidate := base;
  while exists (select 1 from public.profiles where login_name = candidate) loop
    candidate := left(base, 15) || '_' || substr(md5(random()::text), 1, 4);
  end loop;

  insert into public.profiles (id, username, login_name, role)
  values (new.id, candidate, candidate, 'user');
  return new;
end;
$$;

-- Ganti nama tampilan: bebas (3-30 karakter), tanpa cek duplikat.
create or replace function public.set_my_username(new_username text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  nm text := btrim(new_username);
begin
  if auth.uid() is null then
    raise exception 'Belum login';
  end if;
  if nm is null or char_length(nm) < 3 or char_length(nm) > 30 then
    raise exception 'Username 3-30 karakter.';
  end if;
  update public.profiles set username = nm where id = auth.uid();
  return nm;
end;
$$;

revoke all on function public.set_my_username(text) from public, anon;
grant execute on function public.set_my_username(text) to authenticated;

-- Login password: cari lewat nama login (bukan nama tampilan).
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
  where p.login_name = lower(btrim(p_username))
    and u.email like '%@laporjalan.app'
  limit 1;
$$;

revoke all on function public.login_email(text) from public;
grant execute on function public.login_email(text) to anon, authenticated;
