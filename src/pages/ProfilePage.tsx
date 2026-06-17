import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { User, Mail, Phone, Calendar, Ticket, Check, Clock, XCircle, AlertCircle } from 'lucide-react';

export default function ProfilePage() {
  const { user, tickets, settings } = useStore();

  const myTickets = useMemo(() => {
    if (!user) return [];
    return tickets.filter(t => t.userId === user.id);
  }, [tickets, user]);

  if (!user) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
        <div className="text-center glass rounded-2xl p-12">
          <User className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-400">يجب تسجيل الدخول لعرض الملف الشخصي</h2>
        </div>
      </div>
    );
  }

  const statusConfig: Record<string, { icon: typeof Check; color: string; label: string; bg: string }> = {
    pending: { icon: Clock, color: 'text-yellow-400', label: 'قيد المراجعة', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    sold: { icon: Check, color: 'text-green-400', label: 'مقبول', bg: 'bg-green-500/10 border-green-500/20' },
    rejected: { icon: XCircle, color: 'text-red-400', label: 'مرفوض', bg: 'bg-red-500/10 border-red-500/20' },
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Card */}
        <div className="glass rounded-2xl p-8 mb-8 animate-slide-up">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-royal-500 to-gold-500 flex items-center justify-center text-3xl font-bold text-white">
              {user.fullName.charAt(0)}
            </div>
            <div className="text-center sm:text-right flex-1">
              <h1 className="text-2xl font-bold text-white mb-2">{user.fullName}</h1>
              <div className="flex flex-col sm:flex-row items-center gap-3 text-sm text-gray-400">
                {user.email && (
                  <span className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </span>
                )}
                {user.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    {user.phone}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  انضم {new Date(user.createdAt).toLocaleDateString('ar-SA')}
                </span>
              </div>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-gold-400">{myTickets.length}</div>
              <div className="text-xs text-gray-400">بطاقاتي</div>
            </div>
          </div>
        </div>

        {/* My Tickets */}
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <Ticket className="w-5 h-5 text-gold-400" />
          بطاقاتي
        </h2>

        {myTickets.length > 0 ? (
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.15s' }}>
            {myTickets.map(ticket => {
              const config = statusConfig[ticket.status];
              if (!config) return null;
              const StatusIcon = config.icon;
              return (
                <div key={ticket.id} className={`glass rounded-2xl p-6 border ${config.bg}`}>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 shrink-0">
                      <span className="text-2xl font-bold text-white">{ticket.number}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <StatusIcon className={`w-4 h-4 ${config.color}`} />
                        <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <span>طريقة الدفع: {ticket.paymentMethod}</span>
                        <span>التاريخ: {ticket.bookedAt ? new Date(ticket.bookedAt).toLocaleDateString('ar-SA') : '-'}</span>
                        <span>السعر: {settings.ticketPrice} {settings.currency}</span>
                      </div>
                      {ticket.rejectionReason && (
                        <div className="mt-3 flex items-start gap-2 text-sm text-red-400 bg-red-500/10 rounded-lg p-3">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>سبب الرفض: {ticket.rejectionReason}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 glass rounded-2xl animate-slide-up">
            <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-400 mb-2">لم تشترِ أي بطاقة بعد</h3>
            <p className="text-gray-500">اذهب لصفحة البطاقات واختر بطاقتك المحظوظة!</p>
          </div>
        )}
      </div>
    </div>
  );
}
