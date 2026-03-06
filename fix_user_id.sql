-- Make user_id nullable so inserts work without auth
ALTER TABLE applications ALTER COLUMN user_id DROP NOT NULL;
