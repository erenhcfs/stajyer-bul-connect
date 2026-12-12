-- New candidate profiles are visible by default. Candidates can opt out from /profil.
alter table public.profiles
  alter column is_looking_for_internship set default true;

-- Profiles already approved by an administrator were intended to be discoverable.
update public.profiles
set is_looking_for_internship = true
where role in ('stajyer', 'ogrenci')
  and approval_status = 'onaylandi'
  and is_looking_for_internship is distinct from true;
