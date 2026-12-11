-- Free-trial bookings ("leads"): the website form inserts, only admins can read or manage.
-- Safe to run more than once. Apply in the Supabase SQL editor (or `supabase db push`).

create table if not exists public.leads (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  name           text not null,
  phone          text not null,
  age            int,
  course         text,
  preferred_time text,
  status         text not null default 'new',
  notes          text,
  student_id     uuid
);
alter table public.leads add column if not exists status     text not null default 'new';
alter table public.leads add column if not exists notes      text;
alter table public.leads add column if not exists student_id uuid;
alter table public.leads add column if not exists created_at timestamptz not null default now();

alter table public.leads drop constraint if exists leads_valid;
alter table public.leads add constraint leads_valid check (
  char_length(btrim(name)) between 2 and 100
  and phone ~ '^[0-9+()\-\s]{7,30}$'
  and (age is null or age between 3 and 99)
  and status in ('new','contacted','trial_booked','joined','not_interested')
  and (notes is null or char_length(notes) <= 2000)
) not valid;                      -- "not valid": old rows are not re-checked, new rows are

create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_status_idx  on public.leads (status);

-- Spam guard: at most 5 website bookings per phone number per hour.
create or replace function private.leads_guard() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if auth.role() = 'anon' then
    new.status := 'new'; new.notes := null; new.student_id := null;        -- visitors cannot set admin fields
    if (select count(*) from public.leads where phone = new.phone and created_at > now() - interval '1 hour') >= 5 then
      raise exception 'Too many requests, please try again later' using errcode = 'P0001';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists leads_guard on public.leads;
create trigger leads_guard before insert on public.leads for each row execute function private.leads_guard();

alter table public.leads enable row level security;
drop policy if exists "visitors add a trial booking" on public.leads;
create policy "visitors add a trial booking" on public.leads for insert to anon, authenticated with check (true);
drop policy if exists "admins manage leads" on public.leads;
create policy "admins manage leads" on public.leads for all to authenticated
  using (private.is_admin()) with check (private.is_admin());

revoke all on public.leads from anon;
grant insert on public.leads to anon;                  -- visitors can only insert, never read
grant select, insert, update, delete on public.leads to authenticated;
