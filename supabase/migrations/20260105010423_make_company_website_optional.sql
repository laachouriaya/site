/*
  # Make company website field optional

  1. Changes
    - Alter `demo_requests` table to make `company_website` column nullable
    - This allows users to submit demo requests without providing their company website
  
  2. Important Notes
    - The company website field is now optional in the contact form
    - Existing records with company_website values remain unchanged
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'demo_requests' AND column_name = 'company_website'
  ) THEN
    ALTER TABLE demo_requests ALTER COLUMN company_website DROP NOT NULL;
  END IF;
END $$;