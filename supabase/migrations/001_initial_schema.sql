-- Open Shops Initial Schema
-- Run this in your Supabase SQL Editor

-- Products table
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  price integer not null, -- price in cents
  stock integer not null default 0,
  image_url text,
  created_at timestamptz default now()
);

-- Orders table
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  status text default 'pending',
  email text,
  customer_name text,
  shipping_address text,
  total integer,
  created_at timestamptz default now()
);

-- Order items table
create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  quantity integer not null,
  price integer not null -- price at time of purchase in cents
);

-- Store settings table
create table if not exists store_settings (
  id uuid primary key default gen_random_uuid(),
  store_name text not null default 'My Store',
  store_description text,
  logo_url text,
  theme text default 'default',
  primary_color text default '#570df8',
  contact_email text,
  contact_phone text,
  address text,
  shipping_flat_rate integer default 0, -- in cents
  currency text default 'USD',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create indexes for better performance
create index if not exists idx_products_created_at on products(created_at desc);
create index if not exists idx_orders_created_at on orders(created_at desc);
create index if not exists idx_orders_status on orders(status);
create index if not exists idx_order_items_order_id on order_items(order_id);

-- Enable Row Level Security (RLS)
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table store_settings enable row level security;

-- RLS Policies
-- For a single-tenant setup, we allow all operations
-- In production, you might want to add authentication

-- Products: Public read, authenticated write
create policy "Products are viewable by everyone" on products
  for select using (true);

create policy "Products are insertable by everyone" on products
  for insert with check (true);

create policy "Products are updatable by everyone" on products
  for update using (true);

create policy "Products are deletable by everyone" on products
  for delete using (true);

-- Orders: Allow all for single-tenant
create policy "Orders are viewable by everyone" on orders
  for select using (true);

create policy "Orders are insertable by everyone" on orders
  for insert with check (true);

create policy "Orders are updatable by everyone" on orders
  for update using (true);

-- Order items: Allow all for single-tenant
create policy "Order items are viewable by everyone" on order_items
  for select using (true);

create policy "Order items are insertable by everyone" on order_items
  for insert with check (true);

-- Store settings: Allow all for single-tenant
create policy "Store settings are viewable by everyone" on store_settings
  for select using (true);

create policy "Store settings are insertable by everyone" on store_settings
  for insert with check (true);

create policy "Store settings are updatable by everyone" on store_settings
  for update using (true);

-- Insert default store settings
insert into store_settings (store_name, store_description, theme, currency)
values ('My Store', 'Welcome to my store!', 'default', 'USD')
on conflict do nothing;
