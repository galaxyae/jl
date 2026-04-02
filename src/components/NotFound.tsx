import { AlertCircle, ArrowLeft } from 'lucide-react';

interface NotFoundProps {
  consignmentNumber: string;
  onBack: () => void;
}

export function NotFound({ consignmentNumber, onBack }: NotFoundProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Search
      </button>

      <div className="bg-white rounded-lg shadow-xl p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 rounded-full p-4">
            <AlertCircle className="w-12 h-12 text-red-600" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">Shipment Not Found</h2>
        <p className="text-gray-600 mb-6">
          We couldn't find any shipment with consignment number:
        </p>
        <p className="text-xl font-mono font-bold text-gray-900 bg-gray-100 px-4 py-3 rounded-lg inline-block mb-6">
          {consignmentNumber}
        </p>

        <div className="text-left bg-blue-50 rounded-lg p-4 space-y-2">
          <p className="text-sm font-semibold text-blue-900">Please verify:</p>
          <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
            <li>The consignment number is correct</li>
            <li>There are no extra spaces or characters</li>
            <li>The shipment has been processed in our system</li>
          </ul>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Need assistance? Contact our support team at{' '}
            <span className="text-blue-600 font-medium">support@jetlinecargo.com</span>
          </p>
        </div>
      </div>
    </div>
  );
}
