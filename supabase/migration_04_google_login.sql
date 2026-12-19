-- Login Google: username otomatis dibuat dari nama/email yang valid & unik.
-- Jalankan di Supabase SQL Editor.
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
  base := lower(coalesce(
    new.raw_user_meta_data->>'username',
    split_part(new.email, '@', 1),
    'user'
  ));
  base := regexp_replace(base, '[^a-z0-9_]', '_', 'g');
  base := left(base, 20);
  if char_length(base) < 3 then
    base := rpad(base, 3, '_');
  end if;

  candidate := base;
  while exists (select 1 from public.profiles where username = candidate) loop
    candidate := left(base, 15) || '_' || substr(md5(random()::text), 1, 4);
  end loop;

  insert into public.profiles (id, username, role)
  values (new.id, candidate, 'user');
  return new;
end;
$$;
