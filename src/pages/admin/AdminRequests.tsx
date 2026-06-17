import { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Check, X, Clock, Eye, Filter, Search, FileText, AlertCircle } from 'lucide-react';

export default function AdminRequests() {
  const { tickets, acceptRequest, rejectRequest } = useStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'sold' | 'rejected'>('pending');
  const [search, setSearch] = useState('');
  const [rejectingTicket, setRejectingTicket] = useState<number | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [viewImage, setViewImage] = useState<string | null>(null);

  const requests = useMemo(() => {
    return tickets
      .filter(t => t.status !== 'available')
      .filter(t => filter === 'all' || t.status === filter)
      .filter(t => search === '' || t.number.toString().includes(search) || (t.userName?.includes(search) ?? false))
      .sort((a, b) => {
        const dateA = a.bookedAt ? new Date(a.bookedAt).getTime() : 0;
        const dateB = b.bookedAt ? new Date(b.bookedAt).getTime() : 0;
        return dateB - dateA;
      });
  }, [tickets, filter, search]);

  const handleAccept = (number: number) => {
    acceptRequest(number);
    toast.success(`تم قبول البطاقة رقم ${number} ✅`);
  };

  const handleReject = (number: number) => {
    if (!rejectReason.trim()) {
      toast.error('يرجى كتابة سبب الرفض');
      return;
    }
    rejectRequest(number, rejectReason);
    toast.success(`تم رفض البطاقة رقم ${number}`);
    setRejectingTicket(null);
    setRejectReason('');
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <span className="flex items-center gap-1 text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full"><Clock className="w-3 h-3" />قيد المراجعة</span>;
      case 'sold': return <span className="flex items-center gap-1 text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full"><Check className="w-3 h-3" />مقبول</span>;
      case 'rejected': return <span className="flex items-center gap-1 text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full"><X className="w-3 h-3" />مرفوض</span>;
      default: return null;
    }
  };

  const pendingCount = tickets.filter(t => t.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-gold-400" />
          إدارة الطلبات
          {pendingCount > 0 && (
            <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full">{pendingCount}</span>
          )}
        </h2>
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="بحث بالرقم أو الاسم..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 items-center">
            <Filter className="w-4 h-4 text-gray-500 shrink-0" />
            {[
              { id: 'all' as const, label: 'الكل' },
              { id: 'pending' as const, label: 'قيد المراجعة' },
              { id: 'sold' as const, label: 'مقبول' },
              { id: 'rejected' as const, label: 'مرفوض' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  filter === f.id ? 'bg-gold-500 text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Requests list */}
      <div className="space-y-3">
        {requests.map(ticket => (
          <div key={ticket.id} className="glass rounded-2xl p-5">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-lg font-bold text-white shrink-0">
                  {ticket.number}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white">{ticket.userName}</span>
                    {statusBadge(ticket.status)}
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                    <span>📱 {ticket.transferPhone}</span>
                    <span>💳 {ticket.paymentMethod}</span>
                    <span>📅 {ticket.bookedAt ? new Date(ticket.bookedAt).toLocaleDateString('ar-SA') : '-'}</span>
                    {ticket.prizeContact && <span>📞 {ticket.prizeContact}</span>}
                  </div>
                  {ticket.notes && (
                    <p className="text-xs text-gray-500 mt-1">📝 {ticket.notes}</p>
                  )}
                  {ticket.rejectionReason && (
                    <div className="flex items-center gap-1 text-xs text-red-400 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {ticket.rejectionReason}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {ticket.receiptImage ? (
                  <button
                    onClick={() => setViewImage(ticket.receiptImage!)}
                    className="relative group shrink-0"
                    title="عرض الإيصال للتحقق"
                  >
                    <img
                      src={ticket.receiptImage}
                      alt="إيصال الدفع"
                      className="w-20 h-20 object-cover rounded-lg border-2 border-gold-500/40 group-hover:border-gold-400 transition-all"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 rounded-lg transition-all">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 bg-gold-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      إيصال
                    </span>
                  </button>
                ) : (
                  <div className="w-20 h-20 rounded-lg bg-red-500/10 border-2 border-dashed border-red-500/30 flex flex-col items-center justify-center text-red-400 text-[10px] text-center px-1 shrink-0">
                    <AlertCircle className="w-4 h-4 mb-1" />
                    لا يوجد إيصال
                  </div>
                )}
                {ticket.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleAccept(ticket.number)}
                      className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all text-sm font-medium flex items-center gap-1"
                    >
                      <Check className="w-4 h-4" />
                      قبول
                    </button>
                    <button
                      onClick={() => setRejectingTicket(ticket.number)}
                      className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all text-sm font-medium flex items-center gap-1"
                    >
                      <X className="w-4 h-4" />
                      رفض
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Reject reason input */}
            {rejectingTicket === ticket.number && (
              <div className="mt-4 flex gap-2 animate-slide-up">
                <input
                  type="text"
                  placeholder="سبب الرفض..."
                  value={rejectReason}
                  onChange={e => setRejectReason(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl bg-white/5 border border-red-500/30 text-white placeholder-gray-500 focus:border-red-500 outline-none transition-all text-sm"
                  autoFocus
                />
                <button
                  onClick={() => handleReject(ticket.number)}
                  className="px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-all"
                >
                  تأكيد
                </button>
                <button
                  onClick={() => { setRejectingTicket(null); setRejectReason(''); }}
                  className="px-4 py-2 rounded-xl bg-white/5 text-gray-400 text-sm hover:bg-white/10 transition-all"
                >
                  إلغاء
                </button>
              </div>
            )}
          </div>
        ))}

        {requests.length === 0 && (
          <div className="text-center py-16 glass rounded-2xl">
            <FileText className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">لا توجد طلبات</p>
          </div>
        )}
      </div>

      {/* Image viewer */}
      {viewImage && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 animate-fade-in" onClick={() => setViewImage(null)}>
          <div className="absolute inset-0 bg-black/90" />
          <div className="relative max-w-2xl w-full">
            <button onClick={() => setViewImage(null)} className="absolute -top-10 left-0 text-white hover:text-red-400 transition-all">
              <X className="w-6 h-6" />
            </button>
            <img src={viewImage} alt="إيصال" className="w-full rounded-2xl" />
          </div>
        </div>
      )}
    </div>
  );
}
