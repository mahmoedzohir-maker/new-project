import { useState, useRef, useCallback, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { Rotate3D, Trophy, Play, RotateCcw, History, Ticket, Gift } from 'lucide-react';

export default function AdminDraw() {
  const { tickets, prizes, performDraw, addDrawHistory, drawHistory } = useStore();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<{ number: number; name: string; contact: string; phone: string } | null>(null);
  const [selectedPrize, setSelectedPrize] = useState(prizes[0]?.id || '');
  const wheelRef = useRef<HTMLDivElement>(null);

  const soldTickets = useMemo(() => tickets.filter(t => t.status === 'sold'), [tickets]);

  const wheelColors = [
    '#7c3aed', '#f5c518', '#6d28d9', '#d4a510',
    '#5b21b6', '#b08a0a', '#4c1d95', '#8c6d08',
    '#9333ea', '#eab308', '#a855f7', '#ca8a04',
  ];

  const startDraw = useCallback(() => {
    if (soldTickets.length === 0) {
      toast.error('لا توجد بطاقات مباعة للسحب');
      return;
    }
    if (!selectedPrize) {
      toast.error('يرجى اختيار الجائزة أولاً');
      return;
    }

    setSpinning(true);
    setWinner(null);

    // Perform draw
    const result = performDraw();
    if (!result) {
      setSpinning(false);
      toast.error('فشل السحب');
      return;
    }

    // Calculate spin
    const ticketIndex = soldTickets.findIndex(t => t.number === result.number);
    const segmentAngle = 360 / soldTickets.length;
    const targetAngle = 360 - (ticketIndex * segmentAngle + segmentAngle / 2);
    const totalRotation = rotation + 360 * 8 + targetAngle; // 8 full spins + target

    setRotation(totalRotation);

    // After animation
    setTimeout(() => {
      setSpinning(false);
      const prize = prizes.find(p => p.id === selectedPrize);
      setWinner({
        number: result.number,
        name: result.userName || 'مجهول',
        contact: result.prizeContact || '',
        phone: result.transferPhone || '',
      });
      addDrawHistory({
        ticketNumber: result.number,
        userName: result.userName || 'مجهول',
        userContact: result.prizeContact || '',
        transferPhone: result.transferPhone || '',
        prizeId: selectedPrize,
        prizeName: prize?.name || '',
        prizeContact: result.prizeContact || '',
        createdAt: new Date().toISOString(),
      });
      toast.success(`🎉 الفائز: ${result.userName} - بطاقة رقم ${result.number}!`);
      
      // Fire confetti
      const duration = 3000;
      const end = Date.now() + duration;
      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ['#f5c518', '#7c3aed', '#ffffff'],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ['#f5c518', '#7c3aed', '#ffffff'],
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }, 5000);
  }, [soldTickets, selectedPrize, rotation, performDraw, addDrawHistory, prizes]);

  const resetWheel = () => {
    setRotation(0);
    setWinner(null);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <Rotate3D className="w-5 h-5 text-gold-400" />
        عجلة السحب العشوائي
      </h2>

      {soldTickets.length === 0 ? (
        <div className="text-center py-20 glass rounded-2xl">
          <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-400 mb-2">لا توجد بطاقات مباعة</h3>
          <p className="text-gray-500">يجب قبول طلبات البطاقات أولاً قبل إجراء السحب</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Wheel */}
          <div className="flex flex-col items-center">
            <div className="relative wheel-container mb-8">
              {/* Pointer */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
                <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-gold-500 drop-shadow-lg" />
              </div>

              {/* Wheel SVG */}
              <div
                ref={wheelRef}
                className="w-72 h-72 sm:w-80 sm:h-80 rounded-full relative overflow-hidden border-4 border-gold-500/50"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning ? 'transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none',
                }}
              >
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  {soldTickets.map((ticket, i) => {
                    const angle = 360 / soldTickets.length;
                    const startAngle = i * angle;
                    const endAngle = startAngle + angle;
                    const startRad = (startAngle - 90) * Math.PI / 180;
                    const endRad = (endAngle - 90) * Math.PI / 180;
                    const largeArc = angle > 180 ? 1 : 0;
                    const x1 = 100 + 100 * Math.cos(startRad);
                    const y1 = 100 + 100 * Math.sin(startRad);
                    const x2 = 100 + 100 * Math.cos(endRad);
                    const y2 = 100 + 100 * Math.sin(endRad);
                    const midAngle = ((startAngle + endAngle) / 2 - 90) * Math.PI / 180;
                    const textX = 100 + 65 * Math.cos(midAngle);
                    const textY = 100 + 65 * Math.sin(midAngle);
                    const textRotation = (startAngle + endAngle) / 2;

                    return (
                      <g key={ticket.id}>
                        <path
                          d={`M 100 100 L ${x1} ${y1} A 100 100 0 ${largeArc} 1 ${x2} ${y2} Z`}
                          fill={wheelColors[i % wheelColors.length]}
                          stroke="rgba(0,0,0,0.2)"
                          strokeWidth="0.5"
                        />
                        <text
                          x={textX}
                          y={textY}
                          fill="white"
                          fontSize={soldTickets.length > 20 ? '5' : soldTickets.length > 10 ? '7' : '9'}
                          fontWeight="bold"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                        >
                          {ticket.number}
                        </text>
                      </g>
                    );
                  })}
                  {/* Center circle */}
                  <circle cx="100" cy="100" r="15" fill="#0a0014" stroke="#f5c518" strokeWidth="2" />
                  <text x="100" y="100" fill="#f5c518" fontSize="8" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">🎰</text>
                </svg>
              </div>
            </div>

            {/* Prize selection */}
            <div className="w-full max-w-xs mb-4">
              <label className="block text-sm text-gray-300 mb-2 font-medium">
                <Gift className="w-4 h-4 inline ml-1" />
                اختر الجائزة
              </label>
              <select
                value={selectedPrize}
                onChange={e => setSelectedPrize(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all appearance-none"
                disabled={spinning}
              >
                {prizes.map(p => (
                  <option key={p.id} value={p.id} className="bg-gray-900">{p.icon} {p.rank} - {p.name}</option>
                ))}
              </select>
            </div>

            {/* Controls */}
            <div className="flex gap-3">
              <button
                onClick={startDraw}
                disabled={spinning || soldTickets.length === 0}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold text-lg hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg shadow-gold-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 active:scale-[0.98]"
              >
                <Play className="w-5 h-5" />
                {spinning ? 'جاري السحب...' : 'ابدأ السحب!'}
              </button>
              <button
                onClick={resetWheel}
                disabled={spinning}
                className="px-4 py-3 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-all disabled:opacity-50"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Winner / Info */}
          <div className="space-y-6">
            {/* Sold tickets info */}
            <div className="glass rounded-2xl p-5">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Ticket className="w-5 h-5 text-royal-400" />
                البطاقات المشاركة ({soldTickets.length})
              </h3>
              <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                {soldTickets.map(t => (
                  <span key={t.id} className="px-3 py-1.5 rounded-lg bg-green-500/10 text-green-300 text-sm font-medium border border-green-500/20">
                    {t.number}
                  </span>
                ))}
              </div>
            </div>

            {/* Winner card */}
            {winner && (
              <div className="glass rounded-2xl p-6 border-2 border-gold-500/50 animate-bounce-in">
                <div className="text-center">
                  <div className="text-6xl mb-4 animate-glow">🎉</div>
                  <h3 className="text-2xl font-bold gradient-text mb-4">مبروك للفائز!</h3>
                  <div className="space-y-3 text-right">
                    <div className="flex items-center gap-3 glass rounded-xl p-3">
                      <Trophy className="w-5 h-5 text-gold-400" />
                      <div>
                        <div className="text-xs text-gray-400">الفائز</div>
                        <div className="font-bold text-white">{winner.name}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 glass rounded-xl p-3">
                      <Ticket className="w-5 h-5 text-royal-400" />
                      <div>
                        <div className="text-xs text-gray-400">رقم البطاقة</div>
                        <div className="font-bold text-white">{winner.number}</div>
                      </div>
                    </div>
                    {winner.contact && (
                      <div className="flex items-center gap-3 glass rounded-xl p-3">
                        <Gift className="w-5 h-5 text-green-400" />
                        <div>
                          <div className="text-xs text-gray-400">التواصل</div>
                          <div className="font-bold text-white">{winner.contact}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Recent draws */}
            {drawHistory.length > 0 && (
              <div className="glass rounded-2xl p-5">
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <History className="w-5 h-5 text-gold-400" />
                  آخر السحوبات
                </h3>
                <div className="space-y-2">
                  {drawHistory.slice(0, 5).map(d => (
                    <div key={d.id} className="flex items-center gap-3 text-sm p-2 rounded-lg bg-white/5">
                      <span className="text-gold-400">🏆</span>
                      <span className="text-white font-medium">{d.userName}</span>
                      <span className="text-gray-500">-</span>
                      <span className="text-gray-400">بطاقة {d.ticketNumber}</span>
                      <span className="text-gray-500 mr-auto">{d.prizeName}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
