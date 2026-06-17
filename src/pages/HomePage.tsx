import { useStore } from '../store/useStore';
import { Sparkles, Ticket, Gift, Trophy, ArrowLeft, Star, Users, Shield } from 'lucide-react';

interface HomePageProps {
  onAuthClick: () => void;
}

export default function HomePage({ onAuthClick }: HomePageProps) {
  const { settings, user, setCurrentPage, getStats, prizes } = useStore();
  const stats = getStats();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background - CSS gradient instead of image for singlefile build */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-royal-900 via-royal-950 to-[#0a0014]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(124,58,237,0.3)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(245,197,24,0.1)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(124,58,237,0.05)_0%,_transparent_70%)]" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gold-400 rounded-full opacity-40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-5xl mx-auto px-4 text-center animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-sm text-gold-300 font-medium">منصة السحوبات الأولى في المملكة</span>
            <Sparkles className="w-4 h-4 text-gold-400" />
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="gradient-text">{settings.siteName}</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            اشترِ بطاقتك المرقمة وانتظر السحب العشوائي لتفوز بجوائز قيّمة! 
            <br />
            <span className="text-gold-400 font-bold">سعر البطاقة {settings.ticketPrice} {settings.currency} فقط</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            {user ? (
              <button
                onClick={() => setCurrentPage('tickets')}
                className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold text-lg hover:from-gold-400 hover:to-gold-500 transition-all shadow-xl shadow-gold-500/30 hover:shadow-gold-500/50 active:scale-[0.98] flex items-center gap-2"
              >
                <Ticket className="w-5 h-5" />
                اشترِ بطاقتك الآن
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={onAuthClick}
                className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold text-lg hover:from-gold-400 hover:to-gold-500 transition-all shadow-xl shadow-gold-500/30 hover:shadow-gold-500/50 active:scale-[0.98] flex items-center gap-2"
              >
                <Ticket className="w-5 h-5" />
                سجل واشترِ بطاقتك
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
            )}
            <button
              onClick={() => setCurrentPage('prizes')}
              className="px-8 py-4 rounded-2xl glass text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Gift className="w-5 h-5 text-gold-400" />
              تعرف على الجوائز
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: 'إجمالي البطاقات', value: stats.total, icon: Ticket, color: 'from-royal-500 to-royal-600' },
              { label: 'بطاقات متاحة', value: stats.available, icon: Star, color: 'from-green-500 to-emerald-600' },
              { label: 'بطاقات مباعة', value: stats.sold, icon: Trophy, color: 'from-gold-500 to-gold-600' },
              { label: 'المشتركين', value: stats.users, icon: Users, color: 'from-blue-500 to-cyan-600' },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-4 text-center group hover:bg-white/10 transition-all">
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} mb-2`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">كيف تعمل المنصة؟</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">ثلاث خطوات بسيطة للمشاركة في السحب والفوز بجوائز قيّمة</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'سجّل واختر بطاقتك',
                desc: 'أنشئ حسابك المجاني واختر رقم بطاقتك المحظوظة من البطاقات المتاحة',
                icon: Ticket,
                gradient: 'from-royal-500 to-royal-600',
              },
              {
                step: '02',
                title: 'ادفع وأرسل الإيصال',
                desc: 'حوّل مبلغ البطاقة عبر إحدى طرق الدفع المتاحة وارفع صورة الإيصال',
                icon: Shield,
                gradient: 'from-gold-500 to-gold-600',
              },
              {
                step: '03',
                title: 'انتظر السحب وافوز!',
                desc: 'بعد قبول طلبك، انتظر السحب العشوائي بالعجلة الدوارة لتكون الفائز المحظوظ',
                icon: Trophy,
                gradient: 'from-green-500 to-emerald-600',
              },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="glass rounded-2xl p-8 h-full hover:bg-white/10 transition-all duration-500 group-hover:-translate-y-2">
                  <div className="text-6xl font-black text-white/5 absolute top-4 left-4">{item.step}</div>
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} mb-6 shadow-lg`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prizes Preview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              <span className="gradient-text">جوائز مذهلة</span> بانتظارك
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">اطلع على الجوائز الرائعة التي يمكنك الفوز بها</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {prizes.slice(0, 3).map((prize, i) => (
              <div key={prize.id} className="group relative">
                <div className={`glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 group-hover:-translate-y-2 ${i === 0 ? 'ring-2 ring-gold-500/50' : ''}`}>
                  <div className={`h-48 overflow-hidden flex items-center justify-center ${
                    i === 0 ? 'bg-gradient-to-br from-gold-600/20 via-gold-500/10 to-royal-900/30' :
                    i === 1 ? 'bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-royal-900/30' :
                    'bg-gradient-to-br from-royal-600/20 via-purple-500/10 to-royal-900/30'
                  }`}>
                    <span className="text-7xl group-hover:scale-125 transition-transform duration-500">{prize.icon}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{prize.icon}</span>
                      <div>
                        <div className={`text-xs font-bold px-2 py-0.5 rounded-full ${i === 0 ? 'bg-gold-500/20 text-gold-400' : i === 1 ? 'bg-gray-400/20 text-gray-300' : 'bg-amber-700/20 text-amber-500'}`}>
                          {prize.rank}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{prize.name}</h3>
                    <p className="text-gray-400">{prize.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => setCurrentPage('prizes')}
              className="px-6 py-3 rounded-xl glass text-white font-medium hover:bg-white/10 transition-all inline-flex items-center gap-2"
            >
              عرض كل الجوائز
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
