import { create } from 'zustand';

const isBrowser = typeof window !== 'undefined';

// Types
export interface User {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  isAdmin: boolean;
  isBanned: boolean;
  createdAt: string;
}

export interface Ticket {
  id: string;
  number: number;
  status: 'available' | 'pending' | 'sold' | 'rejected';
  userId?: string;
  userName?: string;
  transferPhone?: string;
  paymentMethod?: string;
  receiptImage?: string;
  rejectionReason?: string;
  bookedAt?: string;
  notes?: string;
  prizeContact?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  details: string;
}

export interface Prize {
  id: string;
  rank: string;
  name: string;
  description: string;
  icon: string;
  image?: string;
}

export interface DrawHistory {
  id: string;
  ticketNumber: number;
  userName: string;
  userContact: string;
  transferPhone: string;
  prizeId?: string;
  prizeName?: string;
  prizeContact?: string;
  createdAt: string;
}

export interface AppSettings {
  siteName: string;
  currency: string;
  ticketPrice: number;
  totalTickets: number;
}

interface AppState {
  user: User | null;
  users: User[];
  tickets: Ticket[];
  paymentMethods: PaymentMethod[];
  prizes: Prize[];
  drawHistory: DrawHistory[];
  settings: AppSettings;
  currentPage: string;
  adminTab: string;

  setUser: (user: User | null) => void;
  setCurrentPage: (page: string) => void;
  setAdminTab: (tab: string) => void;

  login: (identifier: string, password: string) => boolean;
  register: (fullName: string, email: string, phone: string, password: string) => boolean;
  logout: () => void;
  adminLogin: (username: string, password: string) => Promise<boolean>;

  bookTicket: (ticketNumber: number, data: Partial<Ticket>) => boolean;
  acceptRequest: (ticketNumber: number) => void;
  rejectRequest: (ticketNumber: number, reason: string) => void;

  banUser: (userId: string) => void;
  unbanUser: (userId: string) => void;

  updateSettings: (settings: Partial<AppSettings>) => void;

  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  updatePaymentMethod: (id: string, method: Partial<PaymentMethod>) => void;
  deletePaymentMethod: (id: string) => void;

  addPrize: (prize: Omit<Prize, 'id'>) => void;
  updatePrize: (id: string, prize: Partial<Prize>) => void;
  deletePrize: (id: string) => void;

  performDraw: () => Ticket | null;
  addDrawHistory: (entry: Omit<DrawHistory, 'id'>) => void;

  resetTickets: () => void;

  getStats: () => {
    total: number;
    available: number;
    pending: number;
    sold: number;
    rejected: number;
    users: number;
    banned: number;
    revenue: number;
  };
}

const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

// Demo user names for pre-populated tickets
const demoNames = ['أحمد محمد', 'سارة الغامدي', 'خالد العتيبي', 'نورة الشهري', 'فهد القحطاني', 'ريم الحربي', 'عبدالله الدوسري', 'منال السبيعي'];

// Initialize default tickets with some demo data
const initTickets = (count: number): Ticket[] => {
  const tickets: Ticket[] = [];
  // Pre-populate some tickets as sold/pending for demo purposes
  const soldNumbers = [7, 13, 22, 35, 48, 56, 71, 84];
  const pendingNumbers = [3, 19, 42, 67, 93];
  
  for (let i = 1; i <= count; i++) {
    if (soldNumbers.includes(i)) {
      const nameIdx = soldNumbers.indexOf(i);
      tickets.push({
        id: generateId(),
        number: i,
        status: 'sold',
        userId: `demo-user-${i}`,
        userName: demoNames[nameIdx % demoNames.length],
        transferPhone: `050${Math.floor(1000000 + Math.random() * 9000000)}`,
        paymentMethod: 'STC Pay',
        receiptImage: '',
        bookedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        prizeContact: `050${Math.floor(1000000 + Math.random() * 9000000)}`,
      });
    } else if (pendingNumbers.includes(i)) {
      const nameIdx = pendingNumbers.indexOf(i) + soldNumbers.length;
      tickets.push({
        id: generateId(),
        number: i,
        status: 'pending',
        userId: `demo-user-${i}`,
        userName: demoNames[nameIdx % demoNames.length] || `مستخدم ${i}`,
        transferPhone: `050${Math.floor(1000000 + Math.random() * 9000000)}`,
        paymentMethod: 'تحويل بنكي',
        receiptImage: '',
        bookedAt: new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString(),
        prizeContact: `user${i}@email.com`,
      });
    } else {
      tickets.push({
        id: generateId(),
        number: i,
        status: 'available',
      });
    }
  }
  return tickets;
};

// Load from localStorage
const loadState = <T>(key: string, defaultValue: T): T => {
  if (!isBrowser) return defaultValue;
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return defaultValue;
};

const saveState = (key: string, value: unknown) => {
  if (!isBrowser) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* ignore */ }
};

const defaultSettings: AppSettings = {
  siteName: 'فرصة العمر',
  currency: 'ريال',
  ticketPrice: 100,
  totalTickets: 100,
};

const defaultPaymentMethods: PaymentMethod[] = [
  { id: '1', name: 'تحويل بنكي', details: 'IBAN: SA12 3456 7890 1234 5678 9012\nاسم البنك: البنك الأهلي\nاسم المستفيد: مؤسسة فرصة العمر' },
  { id: '2', name: 'STC Pay', details: 'رقم: 0501234567' },
  { id: '3', name: 'Urpay', details: 'رقم: 0507654321' },
];

const defaultPrizes: Prize[] = [
  { id: '1', rank: 'المركز الأول', name: 'الجائزة الكبرى', description: 'سيارة فاخرة موديل 2025', icon: '🏆', image: '/images/prize-car.jpg' },
  { id: '2', rank: 'المركز الثاني', name: 'رحلة سياحية', description: 'رحلة سياحية لشخصين إلى المالديف', icon: '✈️', image: '/images/prize-travel.jpg' },
  { id: '3', rank: 'المركز الثالث', name: 'جهاز إلكتروني', description: 'آيفون 16 برو ماكس + آيباد برو', icon: '📱' },
];

// Default admin user
const defaultAdmin: User = {
  id: 'admin-001',
  fullName: 'المسؤول',
  email: 'admin@farza.com',
  isAdmin: true,
  isBanned: false,
  createdAt: new Date().toISOString(),
};

// Demo users for testing
const defaultUsers: User[] = [
  defaultAdmin,
  { id: 'user-001', fullName: 'أحمد محمد', email: 'ahmed@test.com', phone: '0501111111', isAdmin: false, isBanned: false, createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'user-002', fullName: 'سارة الغامدي', email: 'sara@test.com', phone: '0502222222', isAdmin: false, isBanned: false, createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'user-003', fullName: 'خالد العتيبي', email: 'khaled@test.com', phone: '0503333333', isAdmin: false, isBanned: false, createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
];

// Passwords stored separately (in real app this would be hashed in backend)
const getPasswords = (): Record<string, string> => {
  return loadState('farza_passwords', { 'ahmed@test.com': '123456', 'sara@test.com': '123456', 'khaled@test.com': '123456', '0501111111': '123456', '0502222222': '123456', '0503333333': '123456' });
};
const savePassword = (identifier: string, password: string) => {
  const passwords = getPasswords();
  passwords[identifier] = password;
  saveState('farza_passwords', passwords);
};

export const useStore = create<AppState>((set, get) => ({
  user: loadState<User | null>('farza_user', null),
  users: loadState<User[]>('farza_users', defaultUsers),
  tickets: loadState<Ticket[]>('farza_tickets', initTickets(defaultSettings.totalTickets)),
  paymentMethods: loadState<PaymentMethod[]>('farza_payment_methods', defaultPaymentMethods),
  prizes: loadState<Prize[]>('farza_prizes', defaultPrizes),
  drawHistory: loadState<DrawHistory[]>('farza_draw_history', []),
  settings: loadState<AppSettings>('farza_settings', defaultSettings),
  currentPage: 'home',
  adminTab: 'stats',

  setUser: (user) => {
    saveState('farza_user', user);
    set({ user });
  },
  setCurrentPage: (page) => set({ currentPage: page }),
  setAdminTab: (tab) => set({ adminTab: tab }),

  login: (identifier, password) => {
    const { users } = get();
    const passwords = getPasswords();
    const user = users.find(u => u.email === identifier || u.phone === identifier);
    if (!user) return false;
    if (user.isBanned) return false;
    if (passwords[identifier] !== password && passwords[user.email || ''] !== password && passwords[user.phone || ''] !== password) return false;
    saveState('farza_user', user);
    set({ user });
    return true;
  },

  register: (fullName, email, phone, password) => {
    const { users } = get();
    const exists = users.find(u => (email && u.email === email) || (phone && u.phone === phone));
    if (exists) return false;
    const newUser: User = {
      id: generateId(),
      fullName,
      email: email || undefined,
      phone: phone || undefined,
      isAdmin: false,
      isBanned: false,
      createdAt: new Date().toISOString(),
    };
    if (email) savePassword(email, password);
    if (phone) savePassword(phone, password);
    const updatedUsers = [...users, newUser];
    saveState('farza_users', updatedUsers);
    saveState('farza_user', newUser);
    set({ users: updatedUsers, user: newUser });
    return true;
  },

  logout: () => {
    if (isBrowser) localStorage.removeItem('farza_user');
    set({ user: null, currentPage: 'home' });
  },

  adminLogin: async (username, password) => {
    try {
      const { verifyAdminCredentials } = await import('@/lib/admin-auth.functions');
      const result = await verifyAdminCredentials({ data: { username, password } });
      if (!result?.ok) return false;
      const { users } = get();
      const admin = users.find(u => u.isAdmin);
      if (!admin) return false;
      saveState('farza_user', admin);
      set({ user: admin, currentPage: 'admin' });
      return true;
    } catch {
      return false;
    }
  },

  bookTicket: (ticketNumber, data) => {
    const { tickets, user } = get();
    if (!user) return false;
    const ticketIndex = tickets.findIndex(t => t.number === ticketNumber);
    if (ticketIndex === -1 || tickets[ticketIndex].status !== 'available') return false;
    const updatedTickets = [...tickets];
    updatedTickets[ticketIndex] = {
      ...updatedTickets[ticketIndex],
      status: 'pending',
      userId: user.id,
      userName: data.userName || user.fullName,
      transferPhone: data.transferPhone,
      paymentMethod: data.paymentMethod,
      receiptImage: data.receiptImage,
      notes: data.notes,
      prizeContact: data.prizeContact,
      bookedAt: new Date().toISOString(),
    };
    saveState('farza_tickets', updatedTickets);
    set({ tickets: updatedTickets });
    return true;
  },

  acceptRequest: (ticketNumber) => {
    const { tickets } = get();
    const updatedTickets = tickets.map(t =>
      t.number === ticketNumber ? { ...t, status: 'sold' as const, rejectionReason: undefined } : t
    );
    saveState('farza_tickets', updatedTickets);
    set({ tickets: updatedTickets });
  },

  rejectRequest: (ticketNumber, reason) => {
    const { tickets } = get();
    const updatedTickets = tickets.map(t =>
      t.number === ticketNumber ? { ...t, status: 'rejected' as const, rejectionReason: reason } : t
    );
    saveState('farza_tickets', updatedTickets);
    set({ tickets: updatedTickets });
  },

  banUser: (userId) => {
    const { users, user } = get();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, isBanned: true } : u);
    saveState('farza_users', updatedUsers);
    set({ users: updatedUsers });
    if (user?.id === userId) {
      if (isBrowser) localStorage.removeItem('farza_user');
      set({ user: null });
    }
  },

  unbanUser: (userId) => {
    const { users } = get();
    const updatedUsers = users.map(u => u.id === userId ? { ...u, isBanned: false } : u);
    saveState('farza_users', updatedUsers);
    set({ users: updatedUsers });
  },

  updateSettings: (newSettings) => {
    const { settings } = get();
    const updated = { ...settings, ...newSettings };
    saveState('farza_settings', updated);
    set({ settings: updated });
  },

  addPaymentMethod: (method) => {
    const { paymentMethods } = get();
    const newMethod = { ...method, id: generateId() };
    const updated = [...paymentMethods, newMethod];
    saveState('farza_payment_methods', updated);
    set({ paymentMethods: updated });
  },

  updatePaymentMethod: (id, method) => {
    const { paymentMethods } = get();
    const updated = paymentMethods.map(m => m.id === id ? { ...m, ...method } : m);
    saveState('farza_payment_methods', updated);
    set({ paymentMethods: updated });
  },

  deletePaymentMethod: (id) => {
    const { paymentMethods } = get();
    const updated = paymentMethods.filter(m => m.id !== id);
    saveState('farza_payment_methods', updated);
    set({ paymentMethods: updated });
  },

  addPrize: (prize) => {
    const { prizes } = get();
    const newPrize = { ...prize, id: generateId() };
    const updated = [...prizes, newPrize];
    saveState('farza_prizes', updated);
    set({ prizes: updated });
  },

  updatePrize: (id, prize) => {
    const { prizes } = get();
    const updated = prizes.map(p => p.id === id ? { ...p, ...prize } : p);
    saveState('farza_prizes', updated);
    set({ prizes: updated });
  },

  deletePrize: (id) => {
    const { prizes } = get();
    const updated = prizes.filter(p => p.id !== id);
    saveState('farza_prizes', updated);
    set({ prizes: updated });
  },

  performDraw: () => {
    const { tickets } = get();
    const soldTickets = tickets.filter(t => t.status === 'sold');
    if (soldTickets.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * soldTickets.length);
    return soldTickets[randomIndex];
  },

  addDrawHistory: (entry) => {
    const { drawHistory } = get();
    const newEntry = { ...entry, id: generateId() };
    const updated = [newEntry, ...drawHistory];
    saveState('farza_draw_history', updated);
    set({ drawHistory: updated });
  },

  resetTickets: () => {
    const { settings } = get();
    const newTickets = initTickets(settings.totalTickets);
    saveState('farza_tickets', newTickets);
    set({ tickets: newTickets });
  },

  getStats: () => {
    const { tickets, users, settings } = get();
    return {
      total: tickets.length,
      available: tickets.filter(t => t.status === 'available').length,
      pending: tickets.filter(t => t.status === 'pending').length,
      sold: tickets.filter(t => t.status === 'sold').length,
      rejected: tickets.filter(t => t.status === 'rejected').length,
      users: users.filter(u => !u.isAdmin).length,
      banned: users.filter(u => u.isBanned).length,
      revenue: tickets.filter(t => t.status === 'sold').length * settings.ticketPrice,
    };
  },
}));
