/*
  # Create demo requests table

  1. New Tables
    - `demo_requests`
      - `id` (uuid, primary key) - Unique identifier for each request
      - `first_name` (text) - First name of the requester
      - `last_name` (text) - Last name of the requester
      - `email` (text) - Email address of the requester
      - `phone` (text) - Phone number of the requester
      - `company_name` (text) - Name of the company
      - `company_website` (text) - Website URL of the company
      - `created_at` (timestamptz) - Timestamp when the request was submitted
      - `status` (text) - Status of the request (default: 'pending')

  2. Security
    - Enable RLS on `demo_requests` table
    - Add policy for inserting new requests (public access for form submissions)
    - Add policy for reading requests (authenticated admin users only)

  3. Important Notes
    - The table stores all demo request submissions
    - Public users can insert new requests through the contact form
    - Only authenticated users can view the requests (for admin purposes)
*/

CREATE TABLE IF NOT EXISTS demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company_name text NOT NULL,
  company_website text NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit demo requests"
  ON demo_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view demo requests"
  ON demo_requests
  FOR SELECT
  TO authenticated
  USING (true);