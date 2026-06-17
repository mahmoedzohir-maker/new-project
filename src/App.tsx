import { useState, useEffect } from 'react';
import { useStore } from './store/useStore';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import TicketsPage from './pages/TicketsPage';
import PrizesPage from './pages/PrizesPage';
import DrawsPage from './pages/DrawsPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import { supabase } from '@/integrations/supabase/client';

function App() {
  const { currentPage, user, setUser } = useStore();
  const [showAuth, setShowAuth] = useState(false);

  // Bridge Supabase auth (Google sign-in) → existing zustand user.
  // Does not touch existing email/phone/admin login flows.
  useEffect(() => {
    const sync = (session: { user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> } } | null) => {
      if (!session?.user) return;
      const meta = session.user.user_metadata ?? {};
      setUser({
        id: session.user.id,
        fullName: (meta.full_name as string) || (meta.name as string) || (session.user.email?.split('@')[0] ?? 'مستخدم'),
        email: session.user.email ?? undefined,
        isAdmin: false,
        isBanned: false,
        createdAt: new Date().toISOString(),
      });
      setShowAuth(false);
    };

    supabase.auth.getSession().then(({ data }) => sync(data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'USER_UPDATED') sync(session);
    });
    return () => subscription.unsubscribe();
  }, [setUser]);

  // Close auth modal whenever a user becomes available
  useEffect(() => {
    if (user) setShowAuth(false);
  }, [user]);


  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onAuthClick={() => setShowAuth(true)} />;
      case 'tickets':
        return <TicketsPage onAuthClick={() => setShowAuth(true)} />;
      case 'prizes':
        return <PrizesPage />;
      case 'draws':
        return <DrawsPage />;
      case 'profile':
        return user ? <ProfilePage /> : <HomePage onAuthClick={() => setShowAuth(true)} />;
      case 'admin':
        return user?.isAdmin ? <AdminDashboard /> : <HomePage onAuthClick={() => setShowAuth(true)} />;
      default:
        return <HomePage onAuthClick={() => setShowAuth(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0014] text-white">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-royal-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-royal-700/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative z-10">
        <Navbar onAuthClick={() => setShowAuth(true)} />

        <main className="min-h-screen">
          {renderPage()}
        </main>

        {currentPage !== 'admin' && <Footer />}
      </div>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'rgba(30, 0, 64, 0.95)',
            color: '#fff',
            border: '1px solid rgba(124, 58, 237, 0.3)',
            backdropFilter: 'blur(20px)',
            borderRadius: '12px',
            fontFamily: 'Tajawal, sans-serif',
          },
          success: {
            iconTheme: {
              primary: '#f5c518',
              secondary: '#000',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
}

export default App;
