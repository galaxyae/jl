import {
  Package,
  Lock,
  Zap,
  Database,
  Users,
  BarChart3,
  CheckCircle,
  Globe,
  Shield,
} from 'lucide-react';

interface PublishedShowcaseProps {
  onStartTracking: () => void;
}

export function PublishedShowcase({ onStartTracking }: PublishedShowcaseProps) {
  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <div className="inline-block bg-blue-100 rounded-full px-4 py-2 mb-4">
          <span className="text-blue-700 font-semibold text-sm">Published Application</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
          Jetline Cargo Tracking System
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A modern, scalable package tracking platform with real-time updates and secure admin management
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <button
            onClick={onStartTracking}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-lg hover:shadow-xl"
          >
            Track a Package
          </button>
          <a
            href="#features"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-lg transition"
          >
            View Features
          </a>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
          <Globe className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-3">Real-time Tracking</h3>
          <p className="text-gray-600">
            Track packages globally with live location updates, detailed checkpoints, and estimated delivery times
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
          <Lock className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Staff Portal</h3>
          <p className="text-gray-600">
            Manage all shipments with encrypted authentication, role-based access control, and secure session management
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
          <Database className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-3">Scalable Database</h3>
          <p className="text-gray-600">
            Built on Supabase PostgreSQL with Row Level Security, indexed queries, and automatic data integrity checks
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
          <Users className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Management</h3>
          <p className="text-gray-600">
            Create, update, and delete shipments with an intuitive dashboard. Status tracking and timeline visualization
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
          <Shield className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-3">Data Security</h3>
          <p className="text-gray-600">
            Enterprise-grade security with RLS policies, foreign key constraints, and comprehensive access controls
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
          <Zap className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-3">High Performance</h3>
          <p className="text-gray-600">
            Optimized database queries, indexed columns, and fast API responses for instant tracking lookups
          </p>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Built With Modern Technology</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-blue-600" />
              Frontend
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                React 18 with TypeScript
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Tailwind CSS for styling
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Lucide React icons
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Vite build tool
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" />
              Backend & Database
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Supabase PostgreSQL
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Row Level Security (RLS)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Built-in Authentication
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Optimized Indexing
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <div className="text-3xl font-bold text-gray-900">3</div>
          <div className="text-gray-600 text-sm mt-1">Demo Shipments</div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <Globe className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <div className="text-3xl font-bold text-gray-900">20+</div>
          <div className="text-gray-600 text-sm mt-1">Tracking Events</div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <div className="text-3xl font-bold text-gray-900">2</div>
          <div className="text-gray-600 text-sm mt-1">User Modes</div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <Shield className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <div className="text-3xl font-bold text-gray-900">100%</div>
          <div className="text-gray-600 text-sm mt-1">RLS Protected</div>
        </div>
      </section>

      {/* Admin Access */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-12 border-2 border-blue-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Staff Access</h2>
        <div className="max-w-2xl mx-auto">
          <p className="text-gray-700 mb-6 text-center">
            Login to the staff portal to create, edit, and manage shipments. Use the credentials below:
          </p>
          <div className="bg-white rounded-lg p-6 space-y-4 shadow-md">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <div className="bg-gray-100 px-4 py-3 rounded-lg font-mono text-gray-900">
                admin@jetlinecargo.com
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <div className="bg-gray-100 px-4 py-3 rounded-lg font-mono text-gray-900">
                JetlineAdmin2024!
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center mt-4">
            Click "Staff? Login here" on the home page to access the dashboard
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center">What You Can Do</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Globe className="w-6 h-6 text-blue-600" />
              Public Tracking
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Search packages by consignment number</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>View complete shipment details and information</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Track journey through interactive timeline</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>See location updates and status changes</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Lock className="w-6 h-6 text-blue-600" />
              Staff Management
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Create new shipments with complete details</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Edit shipment information and status</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Delete shipments when necessary</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>View all shipments in organized dashboard</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
