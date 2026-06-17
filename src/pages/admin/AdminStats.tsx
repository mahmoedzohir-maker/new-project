import { useStore } from '../../store/useStore';
import { Ticket, Users, DollarSign, Ban, Clock, Check, XCircle, TrendingUp } from 'lucide-react';

export default function AdminStats() {
  const { getStats, settings } = useStore();
  const stats = getStats();

  const cards = [
    { label: 'إجمالي البطاقات', value: stats.total, icon: Ticket, gradient: 'from-royal-500 to-royal-600', color: 'text-royal-300' },
    { label: 'بطاقات متاحة', value: stats.available, icon: Ticket, gradient: 'from-blue-500 to-cyan-600', color: 'text-blue-300' },
    { label: 'قيد المراجعة', value: stats.pending, icon: Clock, gradient: 'from-yellow-500 to-amber-600', color: 'text-yellow-300' },
    { label: 'مباعة (مقبولة)', value: stats.sold, icon: Check, gradient: 'from-green-500 to-emerald-600', color: 'text-green-300' },
    { label: 'مرفوضة', value: stats.rejected, icon: XCircle, gradient: 'from-red-500 to-rose-600', color: 'text-red-300' },
    { label: 'المستخدمين', value: stats.users, icon: Users, gradient: 'from-indigo-500 to-purple-600', color: 'text-indigo-300' },
    { label: 'المحظورين', value: stats.banned, icon: Ban, gradient: 'from-orange-500 to-red-600', color: 'text-orange-300' },
    { label: 'الإيرادات', value: `${stats.revenue} ${settings.currency}`, icon: DollarSign, gradient: 'from-gold-500 to-gold-600', color: 'text-gold-300' },
  ];

  const soldPercentage = stats.total > 0 ? Math.round((stats.sold / stats.total) * 100) : 0;
  const pendingPercentage = stats.total > 0 ? Math.round((stats.pending / stats.total) * 100) : 0;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-gold-400" />
        الإحصائيات العامة
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className="glass rounded-2xl p-5 hover:bg-white/10 transition-all group">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} mb-3 group-hover:scale-110 transition-transform`}>
              <card.icon className="w-5 h-5 text-white" />
            </div>
            <div className={`text-2xl font-bold text-white mb-1`}>{card.value}</div>
            <div className="text-sm text-gray-400">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bars */}
      <div className="glass rounded-2xl p-6 space-y-6">
        <h3 className="text-lg font-bold text-white">نسبة المبيعات</h3>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">البطاقات المباعة</span>
            <span className="text-green-400 font-bold">{soldPercentage}%</span>
          </div>
          <div className="h-3 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-1000" style={{ width: `${soldPercentage}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">قيد المراجعة</span>
            <span className="text-yellow-400 font-bold">{pendingPercentage}%</span>
          </div>
          <div className="h-3 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full transition-all duration-1000" style={{ width: `${pendingPercentage}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
