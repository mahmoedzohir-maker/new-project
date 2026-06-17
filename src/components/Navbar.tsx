import { useState } from 'react';
import { useStore } from '../store/useStore';
import { useTheme } from '../hooks/useTheme';
import { Menu, X, User, LogOut, Shield, Home, Gift, Ticket, Trophy, Sun, Moon } from 'lucide-react';

export default function Navbar({ onAuthClick }: { onAuthClick: () => void }) {
  const { user, logout, setCurrentPage, currentPage, settings } = useStore();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'tickets', label: 'البطاقات', icon: Ticket },
    { id: 'prizes', label: 'الجوائز', icon: Gift },
    { id: 'draws', label: 'السحوبات', icon: Trophy },
  ];

  const handleNav = (page: string) => {
    setCurrentPage(page);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-500 to-royal-500 flex items-center justify-center text-xl shadow-lg shadow-gold-500/20 group-hover:shadow-gold-500/40 transition-all">
              🏆
            </div>
            <span className="text-xl font-bold gradient-text">{settings.siteName}</span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-royal-600 to-royal-500 text-white shadow-lg shadow-royal-500/30'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          {/* User section */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}
              title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {user ? (
              <div className="flex items-center gap-2">
                {user.isAdmin && (
                  <button
                    onClick={() => handleNav('admin')}
                    className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      currentPage === 'admin'
                        ? 'bg-gold-500 text-black'
                        : 'bg-gold-500/20 text-gold-400 hover:bg-gold-500/30'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    لوحة التحكم
                  </button>
                )}
                <button
                  onClick={() => handleNav('profile')}
                  className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    currentPage === 'profile'
                      ? 'bg-royal-500 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span className="max-w-24 truncate">{user.fullName}</span>
                </button>
                <button
                  onClick={() => { logout(); handleNav('home'); }}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all"
                  title="تسجيل خروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold text-sm hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50"
              >
                تسجيل الدخول
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass-dark border-t border-white/5 animate-slide-up">
          <div className="px-4 py-3 space-y-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`flex items-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-royal-600 to-royal-500 text-white'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
            {user && (
              <>
                <button
                  onClick={() => handleNav('profile')}
                  className="flex items-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/5"
                >
                  <User className="w-4 h-4" />
                  ملفي الشخصي
                </button>
                {user.isAdmin && (
                  <button
                    onClick={() => handleNav('admin')}
                    className="flex items-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-medium text-gold-400 hover:bg-gold-500/10"
                  >
                    <Shield className="w-4 h-4" />
                    لوحة التحكم
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
