-- Migration 004: Make service category_id optional and add delivery_days column
ALTER TABLE services ALTER COLUMN category_id DROP NOT NULL;
ALTER TABLE services ADD COLUMN IF NOT EXISTS delivery_days INT;
