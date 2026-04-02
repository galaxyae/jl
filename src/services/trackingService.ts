import { supabase } from '../lib/supabase';
import type { TrackingResult } from '../types/database';

async function logTrackingSearch(
  consignmentNumber: string,
  resultFound: boolean,
  metadata?: Record<string, any>
): Promise<void> {
  try {
    const searchTimestamp = new Date().toISOString();

    const logData = {
      consignment_number: consignmentNumber,
      search_timestamp: searchTimestamp,
      result_found: resultFound,
      user_agent: navigator.userAgent,
      metadata: metadata || null,
    };

    await supabase
      .from('tracking_logs')
      .insert(logData);

    const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-tracking-log-email`;

    fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(logData),
    }).catch(err => {
      console.error('Failed to send tracking log email:', err);
    });
  } catch (error) {
    console.error('Failed to log tracking search:', error);
  }
}

export async function trackShipment(consignmentNumber: string): Promise<TrackingResult | null> {
  const { data: shipment, error: shipmentError } = await supabase
    .from('shipments')
    .select('*')
    .eq('consignment_number', consignmentNumber)
    .maybeSingle();

  if (shipmentError || !shipment) {
    await logTrackingSearch(consignmentNumber, false, {
      error: shipmentError?.message || 'Shipment not found'
    });
    return null;
  }

  const { data: events, error: eventsError } = await supabase
    .from('tracking_events')
    .select('*')
    .eq('shipment_id', shipment.id)
    .order('event_time', { ascending: false });

  if (eventsError) {
    await logTrackingSearch(consignmentNumber, false, {
      error: eventsError.message,
      shipment_found: true
    });
    return null;
  }

  await logTrackingSearch(consignmentNumber, true, {
    shipment_status: shipment.status,
    event_count: events?.length || 0
  });

  return {
    shipment,
    events: events || [],
  };
}
