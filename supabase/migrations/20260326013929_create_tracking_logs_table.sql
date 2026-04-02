/*
  # Create Tracking Logs Table

  1. New Tables
    - `tracking_logs`
      - `id` (uuid, primary key) - Unique identifier for each log entry
      - `consignment_number` (text) - The consignment number that was searched
      - `search_timestamp` (timestamptz) - When the search was performed
      - `result_found` (boolean) - Whether the search returned results
      - `ip_address` (text, nullable) - IP address of the searcher if available
      - `user_agent` (text, nullable) - Browser/device information if available
      - `metadata` (jsonb, nullable) - Additional metadata about the search
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on `tracking_logs` table
    - Add policy for admin users to view all logs
    - Add policy to allow anyone to insert logs (for tracking searches)
    - No update or delete policies (logs are immutable)

  3. Indexes
    - Index on consignment_number for efficient lookups
    - Index on search_timestamp for time-based queries
*/

CREATE TABLE IF NOT EXISTS tracking_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consignment_number text NOT NULL,
  search_timestamp timestamptz NOT NULL DEFAULT now(),
  result_found boolean NOT NULL DEFAULT false,
  ip_address text,
  user_agent text,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for efficient querying
CREATE INDEX IF NOT EXISTS idx_tracking_logs_consignment ON tracking_logs(consignment_number);
CREATE INDEX IF NOT EXISTS idx_tracking_logs_timestamp ON tracking_logs(search_timestamp DESC);

-- Enable RLS
ALTER TABLE tracking_logs ENABLE ROW LEVEL SECURITY;

-- Policy: Admin users can view all logs
CREATE POLICY "Admin users can view all tracking logs"
  ON tracking_logs
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

-- Policy: Anyone can insert tracking logs (for logging searches)
CREATE POLICY "Anyone can insert tracking logs"
  ON tracking_logs
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);