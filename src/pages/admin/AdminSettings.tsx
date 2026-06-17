import { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Settings, Save, RefreshCw, AlertTriangle } from 'lucide-react';

export default function AdminSettings() {
  const { settings, updateSettings, resetTickets } = useStore();
  const [siteName, setSiteName] = useState(settings.siteName);
  const [currency, setCurrency] = useState(settings.currency);
  const [ticketPrice, setTicketPrice] = useState(settings.ticketPrice.toString());
  const [totalTickets, setTotalTickets] = useState(settings.totalTickets.toString());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSave = () => {
    if (!siteName.trim()) {
      toast.error('اسم الموقع مطلوب');
      return;
    }
    const price = parseInt(ticketPrice);
    const total = parseInt(totalTickets);
    if (isNaN(price) || price <= 0) {
      toast.error('سعر البطاقة غير صحيح');
      return;
    }
    if (isNaN(total) || total <= 0 || total > 1000) {
      toast.error('عدد البطاقات يجب أن يكون بين 1 و 1000');
      return;
    }
    updateSettings({
      siteName: siteName.trim(),
      currency: currency.trim(),
      ticketPrice: price,
      totalTickets: total,
    });
    toast.success('تم حفظ الإعدادات ✅');
  };

  const handleReset = () => {
    const total = parseInt(totalTickets);
    if (isNaN(total) || total <= 0) return;
    updateSettings({ totalTickets: total });
    resetTickets();
    setShowResetConfirm(false);
    toast.success('تم إعادة تهيئة البطاقات');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <Settings className="w-5 h-5 text-gold-400" />
        الإعدادات العامة
      </h2>

      <div className="glass rounded-2xl p-6 space-y-6">
        {/* Site Name */}
        <div>
          <label className="block text-sm text-gray-300 mb-2 font-medium">اسم الموقع</label>
          <input
            type="text"
            value={siteName}
            onChange={e => setSiteName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all"
          />
        </div>

        {/* Currency */}
        <div>
          <label className="block text-sm text-gray-300 mb-2 font-medium">العملة</label>
          <input
            type="text"
            value={currency}
            onChange={e => setCurrency(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all"
          />
        </div>

        {/* Ticket Price */}
        <div>
          <label className="block text-sm text-gray-300 mb-2 font-medium">سعر البطاقة</label>
          <input
            type="number"
            value={ticketPrice}
            onChange={e => setTicketPrice(e.target.value)}
            min="1"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all"
          />
        </div>

        {/* Total Tickets */}
        <div>
          <label className="block text-sm text-gray-300 mb-2 font-medium">عدد البطاقات الكلي</label>
          <input
            type="number"
            value={totalTickets}
            onChange={e => setTotalTickets(e.target.value)}
            min="1"
            max="1000"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-black font-bold hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          <Save className="w-5 h-5" />
          حفظ الإعدادات
        </button>
      </div>

      {/* Reset Tickets */}
      <div className="glass rounded-2xl p-6 border border-red-500/20">
        <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          منطقة خطرة
        </h3>
        <p className="text-gray-400 text-sm mb-4">
          إعادة تهيئة البطاقات ستحذف جميع البطاقات الحالية وبياناتها وتنشئ بطاقات جديدة حسب العدد المحدد.
        </p>
        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-6 py-3 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all font-medium flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            إعادة تهيئة البطاقات
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="px-6 py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-all flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4" />
              تأكيد الحذف والإعادة
            </button>
            <button
              onClick={() => setShowResetConfirm(false)}
              className="px-6 py-3 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 transition-all"
            >
              إلغاء
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
