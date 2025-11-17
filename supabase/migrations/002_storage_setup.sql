-- Storage bucket setup for product images
-- Run this in your Supabase SQL Editor AFTER enabling Storage in your project

-- Create storage bucket for product images
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict do nothing;

-- Allow public access to product images
create policy "Product images are publicly accessible"
on storage.objects for select
using (bucket_id = 'products');

-- Allow anyone to upload product images (for single-tenant setup)
create policy "Anyone can upload product images"
on storage.objects for insert
with check (bucket_id = 'products');

-- Allow anyone to update product images
create policy "Anyone can update product images"
on storage.objects for update
using (bucket_id = 'products');

-- Allow anyone to delete product images
create policy "Anyone can delete product images"
on storage.objects for delete
using (bucket_id = 'products');
