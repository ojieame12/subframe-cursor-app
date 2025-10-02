-- Users
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now(),
  subscription_tier text default 'free',
  credits_remaining int default 3
);

-- Sites (portfolios)
create table if not exists sites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  subdomain text unique not null,
  custom_domain text unique,
  content jsonb not null default '{}',
  template_id text not null,
  style_id text not null,
  accent_color text,
  published boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  views int default 0,
  last_viewed timestamptz
);

create index if not exists sites_user_id_idx on sites(user_id);
create index if not exists sites_subdomain_idx on sites(subdomain);
create index if not exists sites_updated_at_idx on sites(updated_at desc);

-- Update trigger
create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end; $$ language plpgsql;

drop trigger if exists trg_sites_updated on sites;
create trigger trg_sites_updated before update on sites for each row execute function set_updated_at();

-- Jobs
create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  site_id uuid references sites(id) on delete cascade,
  type text not null,
  status text default 'queued',
  input jsonb,
  output jsonb,
  error text,
  attempts int default 0,
  created_at timestamptz default now(),
  completed_at timestamptz
);

create index if not exists jobs_site_id_idx on jobs(site_id);
create index if not exists jobs_status_idx on jobs(status);
create index if not exists jobs_type_idx on jobs(type);

-- Testimonials
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  site_id uuid references sites(id) on delete cascade,
  referral_name text not null,
  referral_email text,
  referral_phone text,
  token uuid default gen_random_uuid(),
  status text default 'pending',
  outreach_method text,
  testimonial_text text,
  author_title text,
  author_company text,
  verified_via text,
  created_at timestamptz default now(),
  submitted_at timestamptz
);

create index if not exists testimonials_site_id_idx on testimonials(site_id);
create index if not exists testimonials_token_idx on testimonials(token);

-- (Optional) RLS policies should be enabled and scoped to auth.uid() when integrating Supabase Auth.

