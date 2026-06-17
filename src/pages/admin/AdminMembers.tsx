import { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { Users, Search, Ban, ShieldCheck, Mail, Phone, Calendar } from 'lucide-react';

export default function AdminMembers() {
  const { users, banUser, unbanUser } = useStore();
  const [search, setSearch] = useState('');

  const filteredUsers = useMemo(() => {
    return users
      .filter(u => !u.isAdmin)
      .filter(u =>
        search === '' ||
        u.fullName.includes(search) ||
        (u.email?.includes(search) ?? false) ||
        (u.phone?.includes(search) ?? false)
      );
  }, [users, search]);

  const handleBan = (userId: string, name: string) => {
    banUser(userId);
    toast.success(`تم حظر ${name}`);
  };

  const handleUnban = (userId: string, name: string) => {
    unbanUser(userId);
    toast.success(`تم رفع الحظر عن ${name}`);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <Users className="w-5 h-5 text-gold-400" />
        إدارة الأعضاء ({filteredUsers.length})
      </h2>

      {/* Search */}
      <div className="relative">
        <Search className="absolute right-3 top-3 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="بحث بالاسم أو البريد أو الهاتف..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-gold-500 outline-none transition-all"
        />
      </div>

      {/* Members list */}
      <div className="space-y-3">
        {filteredUsers.map(user => (
          <div key={user.id} className={`glass rounded-2xl p-5 ${user.isBanned ? 'border border-red-500/20' : ''}`}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 ${
                user.isBanned
                  ? 'bg-red-500/20 text-red-400'
                  : 'bg-gradient-to-br from-royal-500 to-royal-600 text-white'
              }`}>
                {user.fullName.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-white">{user.fullName}</span>
                  {user.isBanned && (
                    <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Ban className="w-3 h-3" /> محظور
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                  {user.email && (
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {user.email}
                    </span>
                  )}
                  {user.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {user.phone}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(user.createdAt).toLocaleDateString('ar-SA')}
                  </span>
                </div>
              </div>
              <div>
                {user.isBanned ? (
                  <button
                    onClick={() => handleUnban(user.id, user.fullName)}
                    className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all text-sm font-medium flex items-center gap-1"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    رفع الحظر
                  </button>
                ) : (
                  <button
                    onClick={() => handleBan(user.id, user.fullName)}
                    className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all text-sm font-medium flex items-center gap-1"
                  >
                    <Ban className="w-4 h-4" />
                    حظر
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredUsers.length === 0 && (
          <div className="text-center py-16 glass rounded-2xl">
            <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">لا يوجد أعضاء</p>
          </div>
        )}
      </div>
    </div>
  );
}
