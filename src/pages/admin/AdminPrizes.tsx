import { useState, useRef } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Gift, Plus, Edit2, Trash2, Save, X, Upload, Image as ImageIcon } from 'lucide-react';

const MAX_IMAGE_BYTES = 1_500_000; // ~1.5MB raw — base64 ~2MB


export default function AdminPrizes() {
  const { prizes, addPrize, updatePrize, deletePrize } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ rank: '', name: '', description: '', icon: '🏆', image: '' });

  const handleAdd = () => {
    if (!form.rank || !form.name || !form.description) {
      toast.error('جميع الحقول مطلوبة');
      return;
    }
    addPrize(form);
    setForm({ rank: '', name: '', description: '', icon: '🏆', image: '' });
    setAdding(false);
    toast.success('تمت إضافة الجائزة ✅');
  };

  const handleUpdate = (id: string) => {
    if (!form.rank || !form.name || !form.description) {
      toast.error('جميع الحقول مطلوبة');
      return;
    }
    updatePrize(id, form);
    setEditing(null);
    toast.success('تم تحديث الجائزة ✅');
  };

  const handleDelete = (id: string) => {
    deletePrize(id);
    toast.success('تم حذف الجائزة');
  };

  const startEdit = (prize: typeof prizes[0]) => {
    setForm({ rank: prize.rank, name: prize.name, description: prize.description, icon: prize.icon, image: prize.image || '' });
    setEditing(prize.id);
    setAdding(false);
  };

  const startAdd = () => {
    setForm({ rank: '', name: '', description: '', icon: '🏆', image: '' });
    setAdding(true);
    setEditing(null);
  };

  const icons = ['🏆', '🥇', '🥈', '🥉', '🎁', '💰', '🚗', '✈️', '📱', '💎', '⭐', '🎯'];

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePickImage = (file: File | undefined | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('الرجاء اختيار صورة');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error('حجم الصورة كبير جداً (الحد الأقصى 1.5 ميغابايت)');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm(prev => ({ ...prev, image: String(reader.result || '') }));
    };
    reader.onerror = () => toast.error('تعذر قراءة الصورة');
    reader.readAsDataURL(file);
  };

  const renderImageField = () => (
    <div>
      <label className="block text-sm text-gray-300 mb-1.5">صورة الجائزة (اختياري)</label>
      <div className="flex items-start gap-3">
        <div className="w-20 h-20 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
          {form.image ? (
            <img src={form.image} alt="معاينة" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-6 h-6 text-gray-500" />
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={e => handlePickImage(e.target.files?.[0])}
            className="hidden"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-2 rounded-lg bg-gold-500/20 text-gold-400 hover:bg-gold-500/30 transition-all text-sm flex items-center gap-1"
            >
              <Upload className="w-4 h-4" /> رفع صورة
            </button>
            {form.image && (
              <button
                type="button"
                onClick={() => setForm({ ...form, image: '' })}
                className="px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all text-sm flex items-center gap-1"
              >
                <X className="w-4 h-4" /> إزالة
              </button>
            )}
          </div>
          <input
            type="url"
            placeholder="أو ألصق رابط الصورة"
            value={form.image.startsWith('data:') ? '' : form.image}
            onChange={e => setForm({ ...form, image: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all text-sm"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Gift className="w-5 h-5 text-gold-400" />
          إدارة الجوائز
        </h2>
        <button
          onClick={startAdd}
          className="px-4 py-2 rounded-xl bg-gold-500/20 text-gold-400 hover:bg-gold-500/30 transition-all text-sm font-medium flex items-center gap-1"
        >
          <Plus className="w-4 h-4" />
          إضافة جائزة
        </button>
      </div>

      {/* Add form */}
      {adding && (
        <div className="glass rounded-2xl p-6 border border-gold-500/20 animate-slide-up space-y-4">
          <h3 className="text-lg font-bold text-white">إضافة جائزة جديدة</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">المرتبة</label>
              <input
                type="text"
                placeholder="مثال: المركز الأول"
                value={form.rank}
                onChange={e => setForm({ ...form, rank: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">اسم الجائزة</label>
              <input
                type="text"
                placeholder="مثال: سيارة فاخرة"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">الوصف</label>
            <textarea
              placeholder="وصف تفصيلي للجائزة"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              rows={2}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all resize-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">الأيقونة</label>
            <div className="flex flex-wrap gap-2">
              {icons.map(icon => (
                <button
                  key={icon}
                  onClick={() => setForm({ ...form, icon })}
                  className={`w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all ${
                    form.icon === icon ? 'bg-gold-500 scale-110' : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          {renderImageField()}
          <div className="flex gap-3">
            <button
              onClick={handleAdd}
              className="px-6 py-2.5 rounded-xl bg-gold-500 text-black font-bold hover:bg-gold-400 transition-all flex items-center gap-1"
            >
              <Save className="w-4 h-4" />
              حفظ
            </button>
            <button
              onClick={() => setAdding(false)}
              className="px-6 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 transition-all"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* Prizes list */}
      <div className="space-y-3">
        {prizes.map(prize => (
          <div key={prize.id} className="glass rounded-2xl p-5">
            {editing === prize.id ? (
              <div className="space-y-4 animate-slide-up">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={form.rank}
                    onChange={e => setForm({ ...form, rank: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all"
                  />
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all"
                  />
                </div>
                <textarea
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-gold-500 outline-none transition-all resize-none"
                />
                <div className="flex flex-wrap gap-2">
                  {icons.map(icon => (
                    <button
                      key={icon}
                      onClick={() => setForm({ ...form, icon })}
                      className={`w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all ${
                        form.icon === icon ? 'bg-gold-500 scale-110' : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
                {renderImageField()}
                <div className="flex gap-3">
                  <button onClick={() => handleUpdate(prize.id)} className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all text-sm flex items-center gap-1">
                    <Save className="w-4 h-4" /> حفظ
                  </button>
                  <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 transition-all text-sm flex items-center gap-1">
                    <X className="w-4 h-4" /> إلغاء
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                {prize.image ? (
                  <img src={prize.image} alt={prize.name} className="w-14 h-14 rounded-xl object-cover border border-white/10" />
                ) : (
                  <span className="text-3xl">{prize.icon}</span>
                )}
                <div className="flex-1">
                  <div className="text-xs text-gold-400 font-medium mb-0.5">{prize.rank}</div>
                  <h4 className="font-bold text-white">{prize.name}</h4>
                  <p className="text-sm text-gray-400">{prize.description}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(prize)} className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(prize.id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
