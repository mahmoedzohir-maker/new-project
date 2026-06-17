import { useStore } from '../store/useStore';
import { BarChart3, FileText, Users, Settings, Rotate3D, Gift, CreditCard, LogOut } from 'lucide-react';
import AdminStats from './admin/AdminStats';
import AdminRequests from './admin/AdminRequests';
import AdminMembers from './admin/AdminMembers';
import AdminDraw from './admin/AdminDraw';
import AdminSettings from './admin/AdminSettings';
import AdminPrizes from './admin/AdminPrizes';
import AdminPayments from './admin/AdminPayments';

export default function AdminDashboard() {
  const { adminTab, setAdminTab, setCurrentPage } = useStore();

  const tabs = [
    { id: 'stats', label: 'الإحصائيات', icon: BarChart3 },
    { id: 'requests', label: 'الطلبات', icon: FileText },
    { id: 'members', label: 'الأعضاء', icon: Users },
    { id: 'draw', label: 'السحب', icon: Rotate3D },
    { id: 'prizes', label: 'الجوائز', icon: Gift },
    { id: 'payments', label: 'طرق الدفع', icon: CreditCard },
    { id: 'settings', label: 'الإعدادات', icon: Settings },
  ];

  const renderTab = () => {
    switch (adminTab) {
      case 'stats': return <AdminStats />;
      case 'requests': return <AdminRequests />;
      case 'members': return <AdminMembers />;
      case 'draw': return <AdminDraw />;
      case 'prizes': return <AdminPrizes />;
      case 'payments': return <AdminPayments />;
      case 'settings': return <AdminSettings />;
      default: return <AdminStats />;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-slide-up">
          <div>
            <h1 className="text-3xl font-bold text-white">لوحة التحكم</h1>
            <p className="text-gray-400 text-sm mt-1">إدارة المنصة والمستخدمين والسحوبات</p>
          </div>
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all"
          >
            <LogOut className="w-4 h-4" />
            الرئيسية
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-56 shrink-0 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="glass rounded-2xl p-2 lg:sticky lg:top-24">
              <div className="flex lg:flex-col gap-1 overflow-x-auto">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setAdminTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                      adminTab === tab.id
                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black shadow-lg shadow-gold-500/30'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {renderTab()}
          </div>
        </div>
      </div>
    </div>
  );
}
