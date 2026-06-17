import { useStore } from '../store/useStore';
import { Trophy, Star, Sparkles } from 'lucide-react';

export default function PrizesPage() {
  const { prizes } = useStore();

  const rankColors = ['from-gold-500 to-yellow-600', 'from-gray-300 to-gray-400', 'from-amber-600 to-amber-700'];
  const rankBorders = ['ring-gold-500/50', 'ring-gray-400/30', 'ring-amber-600/30'];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-sm text-gold-300 font-medium">جوائز حقيقية بانتظارك</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            <span className="gradient-text">الجوائز</span>
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto text-lg">
            اطلع على الجوائز المذهلة التي يمكنك الفوز بها في السحب القادم
          </p>
        </div>

        {/* Prizes Grid */}
        <div className="space-y-8">
          {prizes.map((prize, index) => (
            <div
              key={prize.id}
              className={`group glass rounded-3xl overflow-hidden animate-slide-up ${index < 3 ? `ring-2 ${rankBorders[index]}` : ''}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                {prize.image && (
                  <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                    <img
                      src={prize.image}
                      alt={prize.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                )}
                
                {/* Content */}
                <div className={`flex-1 p-8 flex flex-col justify-center ${!prize.image ? 'text-center' : ''}`}>
                  <div className="flex items-center gap-4 mb-4">
                    {/* Rank badge */}
                    {index < 3 ? (
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${rankColors[index]} shadow-xl`}>
                        <span className="text-3xl">{prize.icon}</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-royal-500 to-royal-600 shadow-xl">
                        <span className="text-3xl">{prize.icon}</span>
                      </div>
                    )}
                    <div>
                      <div className={`text-sm font-bold px-3 py-1 rounded-full inline-block mb-1 ${
                        index === 0 ? 'bg-gold-500/20 text-gold-400' :
                        index === 1 ? 'bg-gray-400/20 text-gray-300' :
                        index === 2 ? 'bg-amber-600/20 text-amber-400' :
                        'bg-royal-500/20 text-royal-300'
                      }`}>
                        {prize.rank}
                      </div>
                      <h3 className="text-2xl font-bold text-white">{prize.name}</h3>
                    </div>
                  </div>

                  <p className="text-gray-300 text-lg leading-relaxed">{prize.description}</p>

                  {index === 0 && (
                    <div className="mt-6 flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                      ))}
                      <span className="text-gold-400 text-sm font-medium mr-2">الجائزة الأكبر</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {prizes.length === 0 && (
          <div className="text-center py-20">
            <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">لم تُضاف جوائز بعد</p>
          </div>
        )}
      </div>
    </div>
  );
}
