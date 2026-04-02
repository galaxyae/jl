import { useState } from 'react';
import { Search } from 'lucide-react';

interface TrackingFormProps {
  onTrack: (consignmentNumber: string) => void;
  isLoading: boolean;
}

export function TrackingForm({ onTrack, isLoading }: TrackingFormProps) {
  const [consignmentNumber, setConsignmentNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (consignmentNumber.trim()) {
      onTrack(consignmentNumber.trim().toUpperCase());
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Track Your Shipment</h2>
        <p className="text-gray-600">
          Enter your consignment number to get real-time tracking information
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="consignment" className="block text-sm font-medium text-gray-700 mb-2">
            Consignment Number
          </label>
          <div className="relative">
            <input
              type="text"
              id="consignment"
              value={consignmentNumber}
              onChange={(e) => setConsignmentNumber(e.target.value)}
              placeholder="e.g., JLC2024001"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-slate-500 focus:border-transparent outline-none transition"
              disabled={isLoading}
            />
            <Search className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !consignmentNumber.trim()}
          className="w-full bg-brand-slate-700 hover:bg-brand-slate-800 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
        >
          {isLoading ? 'Tracking...' : 'Track Shipment'}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          Need help? Contact us at <span className="text-brand-slate-700 font-medium">support@jetlinecargo.com</span>
        </p>
      </div>
    </div>
  );
}
