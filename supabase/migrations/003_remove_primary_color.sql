-- Remove primary_color column as we're using DaisyUI's built-in theme colors
-- Run this in your Supabase SQL Editor

ALTER TABLE store_settings DROP COLUMN IF EXISTS primary_color;

-- Update default theme to 'light' if it's currently 'default'
UPDATE store_settings
SET theme = 'light'
WHERE theme = 'default' OR theme IS NULL;
