import { Package, MapPin, Calendar, Weight, User, ArrowLeft } from 'lucide-react';
import type { TrackingResult } from '../types/database';

interface TrackingResultsProps {
  result: TrackingResult;
  onBack: () => void;
}

export function TrackingResults({ result, onBack }: TrackingResultsProps) {
  const { shipment, events } = result;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      delivered: 'bg-green-100 text-green-800',
      'in-transit': 'bg-brand-teal-100 text-brand-teal-800',
      processing: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-gray-100 text-gray-800',
      'out-for-delivery': 'bg-brand-cyan-100 text-brand-cyan-800',
    };
    return colors[status.toLowerCase()] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-brand-slate-700 hover:text-brand-slate-800 font-medium transition"
      >
        <ArrowLeft className="w-5 h-5" />
        Track Another Shipment
      </button>

      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-brand-slate-700 to-brand-teal-800 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-brand-cyan-100 text-sm mb-1">Consignment Number</p>
              <h2 className="text-3xl font-bold">{shipment.consignment_number}</h2>
            </div>
            <Package className="w-12 h-12 opacity-80" />
          </div>
          <div className="mt-4">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(shipment.status)} bg-opacity-90`}>
              {shipment.status.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="p-6 grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Shipment Details</h3>

            <div className="flex gap-3">
              <User className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">From</p>
                <p className="font-medium text-gray-900">{shipment.sender_name}</p>
                <p className="text-sm text-gray-600">{shipment.sender_address}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <User className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">To</p>
                <p className="font-medium text-gray-900">{shipment.receiver_name}</p>
                <p className="text-sm text-gray-600">{shipment.receiver_address}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Package Information</h3>

            <div className="flex gap-3">
              <Package className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="font-medium text-gray-900">{shipment.package_description}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Weight className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Weight</p>
                <p className="font-medium text-gray-900">{shipment.weight} kg</p>
              </div>
            </div>

            {shipment.estimated_delivery && (
              <div className="flex gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Estimated Delivery</p>
                  <p className="font-medium text-gray-900">
                    {formatDate(shipment.estimated_delivery)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-xl p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Tracking History</h3>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

          <div className="space-y-6">
            {events.map((event, index) => (
              <div key={event.id} className="relative flex gap-4">
                <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ${
                  index === 0 ? 'bg-brand-teal-700' : 'bg-gray-400'
                } shadow-md`}>
                  <MapPin className="w-4 h-4 text-white" />
                </div>

                <div className="flex-1 pb-6">
                  <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{event.location}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(event.status)}`}>
                        {event.status}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-2">{event.description}</p>
                    <p className="text-sm text-gray-500">{formatDate(event.event_time)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
