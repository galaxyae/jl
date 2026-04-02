/*
  # Jetline Cargo Tracking System

  1. New Tables
    - `shipments`
      - `id` (uuid, primary key) - Unique identifier for the shipment
      - `consignment_number` (text, unique) - Tracking number for the package
      - `sender_name` (text) - Name of the sender
      - `sender_address` (text) - Sender's address
      - `receiver_name` (text) - Name of the receiver
      - `receiver_address` (text) - Receiver's address
      - `package_description` (text) - Description of the package contents
      - `weight` (numeric) - Package weight in kg
      - `status` (text) - Current status of the shipment
      - `created_at` (timestamptz) - When the shipment was created
      - `estimated_delivery` (timestamptz) - Estimated delivery date
    
    - `tracking_events`
      - `id` (uuid, primary key) - Unique identifier for the event
      - `shipment_id` (uuid, foreign key) - Reference to the shipment
      - `location` (text) - Location where the event occurred
      - `status` (text) - Status at this checkpoint
      - `description` (text) - Detailed description of the event
      - `event_time` (timestamptz) - When the event occurred
      - `created_at` (timestamptz) - When the record was created

  2. Security
    - Enable RLS on both tables
    - Add policies allowing public read access for tracking functionality
    - This is a public tracking system, so anyone should be able to track packages
*/

-- Create shipments table
CREATE TABLE IF NOT EXISTS shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consignment_number text UNIQUE NOT NULL,
  sender_name text NOT NULL,
  sender_address text NOT NULL,
  receiver_name text NOT NULL,
  receiver_address text NOT NULL,
  package_description text NOT NULL,
  weight numeric NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  estimated_delivery timestamptz
);

-- Create tracking_events table
CREATE TABLE IF NOT EXISTS tracking_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id uuid NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
  location text NOT NULL,
  status text NOT NULL,
  description text NOT NULL,
  event_time timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_shipments_consignment ON shipments(consignment_number);
CREATE INDEX IF NOT EXISTS idx_tracking_events_shipment ON tracking_events(shipment_id);
CREATE INDEX IF NOT EXISTS idx_tracking_events_time ON tracking_events(event_time);

-- Enable RLS
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (tracking is public)
CREATE POLICY "Anyone can view shipments"
  ON shipments FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view tracking events"
  ON tracking_events FOR SELECT
  USING (true);