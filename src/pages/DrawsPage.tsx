import { useStore } from '../store/useStore';
import { Trophy, Calendar, Ticket, Award, History } from 'lucide-react';

export default function DrawsPage() {
  const { drawHistory, prizes } = useStore();

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-4xl font-bold text-white mb-4">
            <span className="gradient-text">سجل السحوبات</span>
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            اطلع على نتائج السحوبات السابقة والفائزين المحظوظين
          </p>
        </div>

        {drawHistory.length > 0 ? (
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {drawHistory.map((draw) => {
              const prize = prizes.find(p => p.id === draw.prizeId);
              return (
                <div key={draw.id} className="glass rounded-2xl p-6 hover:bg-white/10 transition-all">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 shrink-0">
                      <Trophy className="w-7 h-7 text-black" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg font-bold text-white">{draw.userName}</span>
                        <span className="text-xs bg-gold-500/20 text-gold-400 px-2 py-0.5 rounded-full font-medium">فائز!</span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Ticket className="w-3.5 h-3.5" />
                          بطاقة رقم {draw.ticketNumber}
                        </span>
                        <span className="flex items-center gap-1">
                          <Award className="w-3.5 h-3.5" />
                          {draw.prizeName || prize?.name || 'جائزة'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(draw.createdAt).toLocaleDateString('ar-SA')}
                        </span>
                      </div>
                    </div>
                    <div className="text-3xl">{prize?.icon || '🏆'}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-2xl animate-slide-up">
            <History className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-400 mb-2">لا توجد سحوبات بعد</h3>
            <p className="text-gray-500">ترقبوا السحب القادم!</p>
          </div>
        )}
      </div>
    </div>
  );
}
