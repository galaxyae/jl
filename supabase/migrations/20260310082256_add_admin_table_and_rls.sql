/*
  # Add Admin Management Table

  1. New Tables
    - `admin_users`
      - `id` (uuid, primary key) - User ID
      - `email` (text, unique) - Admin email for login
      - `created_at` (timestamptz) - When account was created

  2. Security
    - Enable RLS on admin_users table
    - Add policy allowing admins to view their own account
    - Create INSERT policy for admin users to manage tracking data
*/

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view their own account"
  ON admin_users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'admin_insert_policy'
  ) THEN
    CREATE POLICY "Admin can insert shipments"
      ON shipments FOR INSERT
      TO authenticated
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid()
        )
      );

    CREATE POLICY "Admin can update shipments"
      ON shipments FOR UPDATE
      TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid()
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid()
        )
      );

    CREATE POLICY "Admin can insert tracking events"
      ON tracking_events FOR INSERT
      TO authenticated
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid()
        )
      );

    CREATE POLICY "Admin can delete tracking events"
      ON tracking_events FOR DELETE
      TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid()
        )
      );
  END IF;
END $$;