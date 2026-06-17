import { useState } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { CreditCard, Plus, Edit2, Trash2, Save, X } from 'lucide-react';

export default function AdminPayments() {
  const { paymentMethods, addPaymentMethod, updatePaymentMethod, deletePaymentMethod } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: '', details: '' });

  const handleAdd = () => {
    if (!form.name || !form.details) {
      toast.error('جميع الحقول مطلوبة');
      return;
    }
    addPaymentMethod(form);
    setForm({ name: '', details: '' });
    setAdding(false);
    toast.success('تمت إضافة طريقة الدفع ✅');
  };

  const handleUpdate = (id: string) => {
    if (!form.name || !form.details) {
      toast.error('جميع الحقول مطلوبة');
      return;
    }
    updatePaymentMethod(id, form);
    setEditing(null);
    toast.success('تم التحديث ✅');
  };

  const handleDelete = (id: string) => {
    deletePaymentMethod(id);
    toast.success('تم الحذف');
  };

  const startEdit = (method: typeof paymentMethods[0]) => {
    setForm({ name: method.name, details: method.details });
    setEditing(method.id);
    setAdding(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-gold-400" />
          طرق الدفع
        </h2>
        <button
          onClick={() => { setAdding(true); setEditing(null); setForm({ name: '', details: '' }); }}
          className="px-4 py-2 rounded-xl bg-gold-500/20 text-gold-400 hover:bg-gold-500/30 transition-all text-sm font-medium flex items-center gap-1"
        >
          <Plus className="w-4 h-4" />
          إضافة طريقة دفع
        </button>
      </div>

      {/* Add form */}
      {adding && (
        <div className="glass rounded-2xl p-6 border border-gold-500/20 animate-slide-up space-y-4">
          <h3 className="text-lg font-bold text-white">إضافة طريقة دفع جديدة</h3>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">اسم الطريقة</label>
            <input
              type="text"
              placeholder="مثال: تحويل بنكي"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">التفاصيل</label>
            <textarea
              placeholder="تفاصيل الدفع (رقم الحساب، IBAN، إلخ)"
              value={form.details}
              onChange={e => setForm({ ...form, details: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all resize-none"
            />
          </div>
          <div className="flex gap-3">
            <button onClick={handleAdd} className="px-6 py-2.5 rounded-xl bg-gold-500 text-black font-bold hover:bg-gold-400 transition-all flex items-center gap-1">
              <Save className="w-4 h-4" /> حفظ
            </button>
            <button onClick={() => setAdding(false)} className="px-6 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 transition-all">
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* Methods list */}
      <div className="space-y-3">
        {paymentMethods.map(method => (
          <div key={method.id} className="glass rounded-2xl p-5">
            {editing === method.id ? (
              <div className="space-y-4 animate-slide-up">
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all"
                />
                <textarea
                  value={form.details}
                  onChange={e => setForm({ ...form, details: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all resize-none"
                />
                <div className="flex gap-3">
                  <button onClick={() => handleUpdate(method.id)} className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all text-sm flex items-center gap-1">
                    <Save className="w-4 h-4" /> حفظ
                  </button>
                  <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 transition-all text-sm flex items-center gap-1">
                    <X className="w-4 h-4" /> إلغاء
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5 text-gold-400" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-white mb-1">{method.name}</h4>
                  <p className="text-sm text-gray-400 whitespace-pre-wrap">{method.details}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(method)} className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(method.id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {paymentMethods.length === 0 && (
          <div className="text-center py-16 glass rounded-2xl">
            <CreditCard className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">لا توجد طرق دفع</p>
          </div>
        )}
      </div>
    </div>
  );
}
