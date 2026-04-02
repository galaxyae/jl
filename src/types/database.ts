export interface Shipment {
  id: string;
  consignment_number: string;
  sender_name: string;
  sender_address: string;
  receiver_name: string;
  receiver_address: string;
  package_description: string;
  weight: number;
  status: string;
  created_at: string;
  estimated_delivery: string | null;
}

export interface TrackingEvent {
  id: string;
  shipment_id: string;
  location: string;
  status: string;
  description: string;
  event_time: string;
  created_at: string;
}

export interface TrackingResult {
  shipment: Shipment;
  events: TrackingEvent[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}
