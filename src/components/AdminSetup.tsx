import { useState } from 'react';
import { AlertCircle, CheckCircle, Loader } from 'lucide-react';

interface AdminSetupProps {
  onSetupComplete: () => void;
}

export function AdminSetup({ onSetupComplete }: AdminSetupProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [setupDone, setSetupDone] = useState(false);

  const handleCreateAdmin = async () => {
    try {
      setLoading(true);
      setError('');
      setMessage('');

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(
        `${supabaseUrl}/functions/v1/create-admin`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${anonKey}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to create admin user');
        return;
      }

      setMessage(
        `Admin user created successfully! Email: admin@jetlinecargo.com`
      );
      setSetupDone(true);
      setTimeout(() => {
        onSetupComplete();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Setup Admin Account</h2>
          <p className="text-gray-600">Initialize the admin account for Jetline Cargo</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-700">
            Initialize the admin account with your credentials. Once created, you'll be able to log in with those credentials.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {message && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-700">{message}</p>
          </div>
        )}

        <button
          onClick={handleCreateAdmin}
          disabled={loading || setupDone}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          {loading && <Loader className="w-4 h-4 animate-spin" />}
          {setupDone ? 'Admin Setup Complete' : 'Create Admin Account'}
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Run this setup once to initialize the admin account
        </p>
      </div>
    </div>
  );
}
