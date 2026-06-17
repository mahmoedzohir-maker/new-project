import { useState } from 'react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import { X, Mail, Phone, Lock, User, Eye, EyeOff, LogIn, UserPlus, Shield } from 'lucide-react';
import { lovable } from '@/integrations/lovable/index';

interface AuthModalProps {
  onClose: () => void;
  initialMode?: 'login' | 'register' | 'admin';
}

export default function AuthModal({ onClose, initialMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'admin'>(initialMode);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const { login, register, adminLogin } = useStore();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      toast.error('جميع الحقول مطلوبة');
      return;
    }
    const success = login(identifier, password);
    if (success) {
      toast.success('تم الدخول بنجاح! 🎉');
      onClose();
    } else {
      toast.error('بيانات الدخول غير صحيحة أو الحساب محظور');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !password) {
      toast.error('الاسم وكلمة المرور مطلوبان');
      return;
    }
    if (!email && !phone) {
      toast.error('البريد الإلكتروني أو رقم الهاتف مطلوب');
      return;
    }
    if (password.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }
    const success = register(fullName, email, phone, password);
    if (success) {
      toast.success('تم التسجيل بنجاح! مرحباً بك 🎉');
      onClose();
    } else {
      toast.error('البريد أو رقم الهاتف مسجل مسبقاً');
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await adminLogin(adminUser, adminPass);
    if (success) {
      toast.success('مرحباً بك في لوحة التحكم');
      onClose();
    } else {
      toast.error('بيانات الدخول غير صحيحة');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md glass rounded-2xl overflow-hidden animate-bounce-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header gradient */}
        <div className="h-2 bg-gradient-to-r from-royal-500 via-gold-500 to-royal-500" />
        
        <div className="p-6">
          {/* Close button */}
          <button onClick={onClose} className="absolute top-4 left-4 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <X className="w-5 h-5" />
          </button>

          {/* Mode tabs */}
          <div className="flex gap-1 mb-6 bg-white/5 p-1 rounded-xl">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === 'login' ? 'bg-royal-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              دخول
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === 'register' ? 'bg-royal-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              تسجيل
            </button>
            <button
              onClick={() => setMode('admin')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === 'admin' ? 'bg-gold-500 text-black shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              مسؤول
            </button>
          </div>

          {/* Google sign-in (available for login & register modes) */}
          {mode !== 'admin' && (
            <div className="mb-5">
              <button
                type="button"
                onClick={async () => {
                  const result = await lovable.auth.signInWithOAuth('google', {
                    redirect_uri: window.location.origin,
                  });
                  if (result.error) {
                    toast.error('تعذر تسجيل الدخول عبر جوجل');
                  }
                }}
                className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-gray-800 font-bold hover:bg-gray-100 transition-all shadow-lg active:scale-[0.98]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/>
                </svg>
                متابعة باستخدام جوجل
              </button>
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-xs text-gray-500">أو</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>
            </div>
          )}

          {/* Login Form */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <h2 className="text-2xl font-bold text-white text-center mb-2">مرحباً بعودتك!</h2>
              <p className="text-gray-400 text-sm text-center mb-6">سجل دخولك للمتابعة</p>
              
              
              <div className="relative">
                <Mail className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="البريد الإلكتروني أو رقم الهاتف"
                  value={identifier}
                  onChange={e => setIdentifier(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-royal-500 focus:ring-1 focus:ring-royal-500 outline-none transition-all"
                  required
                />
              </div>

              <div className="relative">
                <Lock className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="كلمة المرور"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pr-11 pl-11 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-royal-500 focus:ring-1 focus:ring-royal-500 outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-3 text-gray-500 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-royal-500 to-royal-600 text-white font-bold hover:from-royal-400 hover:to-royal-500 transition-all shadow-lg shadow-royal-500/30 hover:shadow-royal-500/50 active:scale-[0.98]"
              >
                تسجيل الدخول
              </button>
            </form>
          )}

          {/* Register Form */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <h2 className="text-2xl font-bold text-white text-center mb-2">حساب جديد</h2>
              <p className="text-gray-400 text-sm text-center mb-6">أنشئ حسابك وابدأ المشاركة</p>

              <div className="relative">
                <User className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="الاسم الكامل"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-royal-500 focus:ring-1 focus:ring-royal-500 outline-none transition-all"
                  required
                />
              </div>

              <div className="relative">
                <Mail className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  placeholder="البريد الإلكتروني (اختياري)"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-royal-500 focus:ring-1 focus:ring-royal-500 outline-none transition-all"
                />
              </div>

              <div className="relative">
                <Phone className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="tel"
                  placeholder="رقم الهاتف (اختياري)"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-royal-500 focus:ring-1 focus:ring-royal-500 outline-none transition-all"
                />
              </div>

              <div className="relative">
                <Lock className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="كلمة المرور (6 أحرف على الأقل)"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pr-11 pl-11 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-royal-500 focus:ring-1 focus:ring-royal-500 outline-none transition-all"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-3 text-gray-500 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 active:scale-[0.98]"
              >
                إنشاء الحساب
              </button>
            </form>
          )}

          {/* Admin Login */}
          {mode === 'admin' && (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <h2 className="text-2xl font-bold text-white text-center mb-2">دخول المسؤول</h2>
              <p className="text-gray-400 text-sm text-center mb-6">لوحة تحكم المسؤولين فقط</p>




              <div className="relative">
                <Shield className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="اسم المستخدم"
                  value={adminUser}
                  onChange={e => setAdminUser(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                  required
                />
              </div>

              <div className="relative">
                <Lock className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="كلمة المرور"
                  value={adminPass}
                  onChange={e => setAdminPass(e.target.value)}
                  className="w-full pr-11 pl-11 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-3 text-gray-500 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 active:scale-[0.98]"
              >
                دخول لوحة التحكم
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
