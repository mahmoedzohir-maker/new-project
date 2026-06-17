import { useState } from 'react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import { X, Upload, Ticket, Phone, CreditCard, MessageSquare, User } from 'lucide-react';

interface BookingModalProps {
  ticketNumber: number;
  onClose: () => void;
}

export default function BookingModal({ ticketNumber, onClose }: BookingModalProps) {
  const { bookTicket, paymentMethods, settings, user } = useStore();
  const [userName, setUserName] = useState(user?.fullName || '');
  const [transferPhone, setTransferPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(paymentMethods[0]?.name || '');
  const [receiptImage, setReceiptImage] = useState('');
  const [notes, setNotes] = useState('');
  const [prizeContact, setPrizeContact] = useState(user?.phone || user?.email || '');
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('حجم الملف يجب أن يكون أقل من 5 ميجابايت');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setReceiptImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !transferPhone || !paymentMethod || !receiptImage || !prizeContact) {
      toast.error('جميع الحقول مطلوبة');
      return;
    }
    setLoading(true);
    // Simulate delay
    await new Promise(r => setTimeout(r, 500));
    const success = bookTicket(ticketNumber, {
      userName,
      transferPhone,
      paymentMethod,
      receiptImage,
      notes,
      prizeContact,
    });
    setLoading(false);
    if (success) {
      toast.success(`تم حجز البطاقة رقم ${ticketNumber} بنجاح! ✅`);
      toast.success('🔐 بياناتك في أمان: نستخدم رقم التواصل فقط للإشعار بالفوز، ولن تُشارك مع أي جهة أخرى.', { duration: 5000 });
      onClose();
    } else {
      toast.error('فشل الحجز. البطاقة غير متاحة.');
    }
  };

  const selectedMethod = paymentMethods.find(m => m.name === paymentMethod);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg glass rounded-2xl overflow-hidden animate-bounce-in max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="h-2 bg-gradient-to-r from-gold-500 via-royal-500 to-gold-500" />
        
        <div className="p-6">
          <button onClick={onClose} className="absolute top-4 left-4 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 text-black mb-3">
              <Ticket className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">حجز البطاقة رقم {ticketNumber}</h2>
            <p className="text-gray-400 text-sm mt-1">السعر: {settings.ticketPrice} {settings.currency}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">الاسم الكامل</label>
              <div className="relative">
                <User className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={userName}
                  onChange={e => setUserName(e.target.value)}
                  placeholder="أدخل اسمك الكامل"
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">رقم جوال التحويل</label>
              <div className="relative">
                <Phone className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="tel"
                  value={transferPhone}
                  onChange={e => setTransferPhone(e.target.value)}
                  placeholder="05XXXXXXXX"
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Prize Contact */}
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">📞 رقم التواصل في حال فوزك ✨</label>
              <p className="text-xs text-gray-500 mb-2">نحتاجه فقط للتواصل معك إذا كُنتَ من الفائزين</p>
              <div className="relative">
                <MessageSquare className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={prizeContact}
                  onChange={e => setPrizeContact(e.target.value)}
                  placeholder="أدخل رقم جوالك أو بريدك الإلكتروني"
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">طريقة الدفع</label>
              <div className="relative">
                <CreditCard className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
                <select
                  value={paymentMethod}
                  onChange={e => setPaymentMethod(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all appearance-none"
                  required
                >
                  {paymentMethods.map(m => (
                    <option key={m.id} value={m.name} className="bg-gray-900">{m.name}</option>
                  ))}
                </select>
              </div>
              {selectedMethod && (
                <div className="mt-2 p-3 rounded-lg bg-gold-500/10 border border-gold-500/20 text-sm text-gold-300 whitespace-pre-wrap">
                  {selectedMethod.details}
                </div>
              )}
            </div>

            {/* Receipt Upload */}
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">صورة إيصال التحويل</label>
              <label className="flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed border-white/10 hover:border-gold-500/50 cursor-pointer transition-all bg-white/5 hover:bg-white/10">
                {receiptImage ? (
                  <img src={receiptImage} alt="إيصال" className="h-full w-full object-contain rounded-xl p-2" />
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-500 mb-2" />
                    <span className="text-sm text-gray-400">اضغط لرفع الإيصال</span>
                    <span className="text-xs text-gray-500 mt-1">PNG, JPG حتى 5MB</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">ملاحظات (اختياري)</label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="أي ملاحظات إضافية..."
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold text-lg hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'جاري الحجز...' : `حجز البطاقة - ${settings.ticketPrice} ${settings.currency}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
