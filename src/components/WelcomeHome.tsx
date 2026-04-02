import { Package, Plane, Globe, Shield, Clock, Award } from 'lucide-react';

interface WelcomeHomeProps {
  onNavigate: (page: string) => void;
}

export function WelcomeHome({ onNavigate }: WelcomeHomeProps) {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Plane className="w-16 h-16 animate-pulse" />
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                Jetline Cargo
              </h1>
            </div>
            <p className="text-2xl md:text-3xl font-semibold text-blue-100 mb-6">
              Your Trusted Partner in Global Logistics
            </p>
            <p className="text-lg md:text-xl text-blue-50 max-w-3xl mx-auto mb-12 leading-relaxed">
              Experience unparalleled speed, security, and reliability in international shipping.
              We connect businesses and individuals across continents with seamless cargo solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('tracking')}
                className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Track Your Shipment
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-blue-800 text-white hover:bg-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-all border-2 border-white/30"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Jetline Cargo?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We deliver more than packages—we deliver peace of mind with every shipment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Reach</h3>
              <p className="text-gray-600 leading-relaxed">
                Connecting over 190 countries with our extensive logistics network. Wherever you need to ship, we'll get it there.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Express delivery options ensure your packages arrive on time, every time. Track in real-time from pickup to doorstep.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Secure & Safe</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced security measures and insurance options protect your valuable cargo throughout its entire journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-12 items-center p-12">
              <div className="text-white">
                <Award className="w-16 h-16 mb-6" />
                <h2 className="text-4xl font-bold mb-6">Industry-Leading Excellence</h2>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  With over 25 years of experience and millions of successful deliveries,
                  Jetline Cargo has earned its reputation as a premier global logistics provider.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                    <span className="text-lg">99.8% On-Time Delivery Rate</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                    <span className="text-lg">24/7 Customer Support</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                    <span className="text-lg">ISO 9001 Certified Operations</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <Package className="w-64 h-64 text-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Ship with Confidence?</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Jetline Cargo for their shipping needs.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Contact Us Today
          </button>
        </div>
      </section>
    </div>
  );
}
