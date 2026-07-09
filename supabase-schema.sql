create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  town text not null,
  address text,
  service text not null,
  preferredDate text,
  notes text,
  status text not null default 'New'
);
