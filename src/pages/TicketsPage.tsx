import { useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import BookingModal from '../components/BookingModal';
import toast from 'react-hot-toast';
import { Search, Filter, Ticket, Check, Clock, XCircle, Lock } from 'lucide-react';

interface TicketsPageProps {
  onAuthClick: () => void;
}

export default function TicketsPage({ onAuthClick }: TicketsPageProps) {
  const { tickets, user, settings } = useStore();
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredTickets = useMemo(() => {
    return tickets.filter(t => {
      const matchesSearch = searchQuery === '' || t.number.toString().includes(searchQuery);
      const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tickets, searchQuery, statusFilter]);

  const counts = useMemo(() => ({
    all: tickets.length,
    available: tickets.filter(t => t.status === 'available').length,
    pending: tickets.filter(t => t.status === 'pending').length,
    sold: tickets.filter(t => t.status === 'sold').length,
  }), [tickets]);

  const handleTicketClick = (ticketNumber: number, status: string) => {
    if (status !== 'available') {
      if (status === 'pending') toast('هذه البطاقة قيد المراجعة ⏳', { icon: '⏳' });
      else if (status === 'sold') toast('هذه البطاقة مباعة ✅', { icon: '✅' });
      else toast('هذه البطاقة غير متاحة', { icon: '❌' });
      return;
    }
    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً');
      onAuthClick();
      return;
    }
    setSelectedTicket(ticketNumber);
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'available':
        return {
          bg: 'bg-gradient-to-br from-royal-600/30 to-royal-700/20 hover:from-royal-500/40 hover:to-royal-600/30 border-royal-500/30 hover:border-royal-400/50',
          text: 'text-white',
          icon: <Ticket className="w-3.5 h-3.5 text-royal-300" />,
          label: 'متاح',
          glow: 'hover:shadow-royal-500/20',
        };
      case 'pending':
        return {
          bg: 'bg-gradient-to-br from-yellow-600/20 to-yellow-700/10 border-yellow-500/20',
          text: 'text-yellow-300',
          icon: <Clock className="w-3.5 h-3.5 text-yellow-400" />,
          label: 'قيد المراجعة',
          glow: '',
        };
      case 'sold':
        return {
          bg: 'bg-gradient-to-br from-green-600/20 to-green-700/10 border-green-500/20',
          text: 'text-green-300',
          icon: <Check className="w-3.5 h-3.5 text-green-400" />,
          label: 'مباع',
          glow: '',
        };
      case 'rejected':
        return {
          bg: 'bg-gradient-to-br from-red-600/20 to-red-700/10 border-red-500/20',
          text: 'text-red-300',
          icon: <XCircle className="w-3.5 h-3.5 text-red-400" />,
          label: 'مرفوض',
          glow: '',
        };
      default:
        return {
          bg: 'bg-white/5 border-white/10',
          text: 'text-gray-400',
          icon: <Lock className="w-3.5 h-3.5" />,
          label: '',
          glow: '',
        };
    }
  };

  const filters = [
    { id: 'all', label: 'الكل', count: counts.all },
    { id: 'available', label: 'متاح', count: counts.available },
    { id: 'pending', label: 'قيد المراجعة', count: counts.pending },
    { id: 'sold', label: 'مباع', count: counts.sold },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <h1 className="text-4xl font-bold text-white mb-3">
            <span className="gradient-text">البطاقات المتاحة</span>
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            اختر رقم بطاقتك المحظوظة وشارك في السحب. سعر البطاقة <span className="text-gold-400 font-bold">{settings.ticketPrice} {settings.currency}</span>
          </p>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-4 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="ابحث برقم البطاقة..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-royal-500 focus:ring-1 focus:ring-royal-500 outline-none transition-all"
              />
            </div>

            {/* Status filters */}
            <div className="flex gap-2 items-center overflow-x-auto">
              <Filter className="w-4 h-4 text-gray-500 shrink-0" />
              {filters.map(f => (
                <button
                  key={f.id}
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    statusFilter === f.id
                      ? 'bg-royal-500 text-white shadow-lg shadow-royal-500/30'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {f.label} ({f.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tickets Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2 sm:gap-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {filteredTickets.map(ticket => {
            const styles = getStatusStyles(ticket.status);
            return (
              <button
                key={ticket.id}
                onClick={() => handleTicketClick(ticket.number, ticket.status)}
                className={`ticket-card relative rounded-xl border p-3 sm:p-4 text-center transition-all duration-300 ${styles.bg} ${styles.glow} ${
                  ticket.status === 'available' ? 'cursor-pointer hover:shadow-lg' : 'cursor-default opacity-75'
                }`}
                title={`بطاقة ${ticket.number} - ${styles.label}`}
              >
                <div className={`text-lg sm:text-xl font-bold ${styles.text}`}>
                  {ticket.number}
                </div>
                <div className="flex items-center justify-center mt-1">
                  {styles.icon}
                </div>
              </button>
            );
          })}
        </div>

        {filteredTickets.length === 0 && (
          <div className="text-center py-20">
            <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">لا توجد بطاقات مطابقة للبحث</p>
          </div>
        )}

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-10 glass rounded-2xl p-4">
          {[
            { color: 'bg-royal-500', label: 'متاح' },
            { color: 'bg-yellow-500', label: 'قيد المراجعة' },
            { color: 'bg-green-500', label: 'مباع' },
            { color: 'bg-red-500', label: 'مرفوض' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2 text-sm text-gray-300">
              <div className={`w-3 h-3 rounded-full ${item.color}`} />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {selectedTicket !== null && (
        <BookingModal ticketNumber={selectedTicket} onClose={() => setSelectedTicket(null)} />
      )}
    </div>
  );
}
