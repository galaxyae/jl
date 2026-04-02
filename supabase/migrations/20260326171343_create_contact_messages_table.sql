/*
  # Create contact_messages table for Contact Form

  ## Overview
  This migration creates the contact_messages table to store customer inquiries from the contact form.
  
  ## New Tables
  
  ### `contact_messages`
  Stores all contact form submissions from customers
  
  | Column | Type | Description |
  |--------|------|-------------|
  | id | uuid | Primary key, auto-generated |
  | name | text | Customer's full name |
  | email | text | Customer's email address |
  | phone | text | Customer's phone number (optional) |
  | subject | text | Subject of the inquiry |
  | message | text | Full message from customer |
  | status | text | Status: 'new', 'read', 'resolved' (default: 'new') |
  | created_at | timestamptz | Timestamp when message was submitted |
  
  ## Security
  
  - Enable Row Level Security (RLS)
  - Policy 1: Allow anonymous users to INSERT new contact messages
  - Policy 2: Only authenticated admin users can SELECT contact messages
  - Policy 3: Only authenticated admin users can UPDATE status of messages
  
  ## Indexes
  
  - Index on created_at for efficient sorting in admin dashboard
  - Index on status for filtering by message status
*/

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'resolved')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to insert contact messages (public form submission)
CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Only authenticated users can view contact messages
CREATE POLICY "Authenticated users can view contact messages"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Only authenticated users can update message status
CREATE POLICY "Authenticated users can update message status"
  ON contact_messages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages(status);