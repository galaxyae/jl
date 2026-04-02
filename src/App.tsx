import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { WelcomeHome } from './components/WelcomeHome';
import { ContactPage } from './components/ContactPage';
import { Navigation } from './components/Navigation';
import { LoginPage } from './components/LoginPage';
import { AdminSetup } from './components/AdminSetup';
import { AdminDashboard } from './components/AdminDashboard';
import { TrackingForm } from './components/TrackingForm';
import { TrackingResults } from './components/TrackingResults';
import { NotFound } from './components/NotFound';
import { trackShipment } from './services/trackingService';
import { supabase } from './lib/supabase';
import type { TrackingResult } from './types/database';

type ViewState =
  | { type: 'home' }
  | { type: 'contact' }
  | { type: 'admin-setup' }
  | { type: 'admin-login' }
  | { type: 'tracking' }
  | { type: 'loading' }
  | { type: 'results'; data: TrackingResult }
  | { type: 'not-found'; consignmentNumber: string };

type AuthState = 'unauthenticated' | 'authenticating' | 'authenticated' | 'error';

function App() {
  const [viewState, setViewState] = useState<ViewState>({ type: 'home' });
  const [authState, setAuthState] = useState<AuthState>('authenticating');
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setAuthState('authenticated');
      } else {
        setAuthState('unauthenticated');
      }
    });

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session) {
        setAuthState('authenticated');
      } else {
        setAuthState('unauthenticated');
      }
    };

    checkSession();

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (email: string, password: string) => {
    try {
      setIsLoginLoading(true);
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      setAuthState('authenticated');
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthState('unauthenticated');
    setViewState({ type: 'home' });
  };

  const handleNavigate = (page: string) => {
    if (page === 'home') {
      setViewState({ type: 'home' });
    } else if (page === 'contact') {
      setViewState({ type: 'contact' });
    } else if (page === 'tracking') {
      setViewState({ type: 'tracking' });
    } else if (page === 'login') {
      setViewState({ type: 'admin-login' });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrack = async (consignmentNumber: string) => {
    setViewState({ type: 'loading' });

    const result = await trackShipment(consignmentNumber);

    if (result) {
      setViewState({ type: 'results', data: result });
    } else {
      setViewState({ type: 'not-found', consignmentNumber });
    }
  };

  const handleBack = () => {
    setViewState({ type: 'home' });
  };

  if (authState === 'authenticating') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (authState === 'authenticated') {
    return (
      <>
        <Header isAdmin onLogout={handleLogout} />
        <AdminDashboard onLogout={handleLogout} />
      </>
    );
  }

  if (authState === 'unauthenticated') {
    const currentPage = viewState.type === 'admin-login' ? 'login' : viewState.type;

    return (
      <div className="min-h-screen bg-white">
        {viewState.type !== 'admin-setup' && viewState.type !== 'admin-login' && (
          <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
        )}

        {viewState.type === 'home' && (
          <>
            <WelcomeHome onNavigate={handleNavigate} />
            <footer className="bg-gray-900 text-white py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="mb-2">© 2026 Jetline Cargo. All rights reserved.</p>
                  <p className="text-sm text-gray-400">Delivering excellence across the globe</p>
                </div>
              </div>
            </footer>
          </>
        )}

        {viewState.type === 'contact' && (
          <>
            <ContactPage />
            <footer className="bg-gray-900 text-white py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="mb-2">© 2026 Jetline Cargo. All rights reserved.</p>
                  <p className="text-sm text-gray-400">Delivering excellence across the globe</p>
                </div>
              </div>
            </footer>
          </>
        )}

        {viewState.type === 'admin-login' && (
          <LoginPage
            onLogin={handleLogin}
            isLoading={isLoginLoading}
            onBack={() => setViewState({ type: 'home' })}
          />
        )}

        {viewState.type === 'tracking' && (
          <>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="space-y-8">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Track Your Shipment
                  </h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Track your packages in real-time with our advanced tracking system.
                    Get detailed information about your shipment's journey.
                  </p>
                </div>
                <TrackingForm onTrack={handleTrack} isLoading={false} />
              </div>
            </main>
            <footer className="bg-gray-900 text-white py-8 mt-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="mb-2">© 2026 Jetline Cargo. All rights reserved.</p>
                  <p className="text-sm text-gray-400">Delivering excellence across the globe</p>
                </div>
              </div>
            </footer>
          </>
        )}

        {viewState.type === 'loading' && (
          <>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="flex flex-col items-center justify-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
                <p className="mt-4 text-gray-600 font-medium">Locating your shipment...</p>
              </div>
            </main>
          </>
        )}

        {viewState.type === 'results' && (
          <>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <TrackingResults result={viewState.data} onBack={handleBack} />
            </main>
            <footer className="bg-gray-900 text-white py-8 mt-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="mb-2">© 2026 Jetline Cargo. All rights reserved.</p>
                  <p className="text-sm text-gray-400">Delivering excellence across the globe</p>
                </div>
              </div>
            </footer>
          </>
        )}

        {viewState.type === 'not-found' && (
          <>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <NotFound
                consignmentNumber={viewState.consignmentNumber}
                onBack={handleBack}
              />
            </main>
            <footer className="bg-gray-900 text-white py-8 mt-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <p className="mb-2">© 2026 Jetline Cargo. All rights reserved.</p>
                  <p className="text-sm text-gray-400">Delivering excellence across the globe</p>
                </div>
              </div>
            </footer>
          </>
        )}
      </div>
    );
  }

  return (
    <>
      <Header isAdmin onLogout={handleLogout} />
      <AdminDashboard onLogout={handleLogout} />
    </>
  );
}

export default App;
