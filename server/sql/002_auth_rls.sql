-- Add owner_id tied to Supabase auth.users and enable RLS policies

-- Sites
alter table if exists sites add column if not exists owner_id uuid;
alter table if exists sites add constraint sites_owner_fk foreign key (owner_id) references auth.users(id) on delete cascade;
update sites set owner_id = null where owner_id is null; -- existing rows; ensure set in app before enabling NOT NULL
alter table if exists sites alter column owner_id set not null;

-- Jobs
alter table if exists jobs add column if not exists owner_id uuid;
alter table if exists jobs add constraint jobs_owner_fk foreign key (owner_id) references auth.users(id) on delete cascade;
update jobs set owner_id = null where owner_id is null;
alter table if exists jobs alter column owner_id set not null;

-- Testimonials
alter table if exists testimonials add column if not exists owner_id uuid;
alter table if exists testimonials add constraint testimonials_owner_fk foreign key (owner_id) references auth.users(id) on delete cascade;
update testimonials set owner_id = null where owner_id is null;
alter table if exists testimonials alter column owner_id set not null;

-- Owner trigger to stamp owner_id from auth.uid()
create or replace function set_owner_id()
returns trigger as $$
begin
  if new.owner_id is null then
    new.owner_id := auth.uid();
  end if;
  return new;
end;$$ language plpgsql security definer;

drop trigger if exists trg_sites_owner on sites;
create trigger trg_sites_owner before insert on sites for each row execute function set_owner_id();

drop trigger if exists trg_jobs_owner on jobs;
create trigger trg_jobs_owner before insert on jobs for each row execute function set_owner_id();

drop trigger if exists trg_testimonials_owner on testimonials;
create trigger trg_testimonials_owner before insert on testimonials for each row execute function set_owner_id();

-- Enable RLS
alter table sites enable row level security;
alter table jobs enable row level security;
alter table testimonials enable row level security;

-- Policies: owner-only CRUD
drop policy if exists sites_owner_all on sites;
create policy sites_owner_all on sites
  for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

drop policy if exists jobs_owner_all on jobs;
create policy jobs_owner_all on jobs
  for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

drop policy if exists testimonials_owner_all on testimonials;
create policy testimonials_owner_all on testimonials
  for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());
