/*
  # Add Subtitle Column to Legal Pages

  1. Purpose
    - Add subtitle field to legal_pages table
    - Allow pages to have an optional subtitle

  2. Changes
    - Add subtitle column (text, nullable)
    - Set default subtitle for existing pages
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'legal_pages' AND column_name = 'subtitle'
  ) THEN
    ALTER TABLE legal_pages ADD COLUMN subtitle text DEFAULT '';
  END IF;
END $$;

UPDATE legal_pages SET subtitle = 'Kısa açıklama' WHERE subtitle IS NULL OR subtitle = '';
