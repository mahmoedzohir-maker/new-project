import { useStore } from '../store/useStore';
import { Heart, Star } from 'lucide-react';

export default function Footer() {
  const { settings } = useStore();
  
  return (
    <footer className="relative mt-20 border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/50 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Star className="w-5 h-5 text-gold-500" />
            <h3 className="text-xl font-bold gradient-text">{settings.siteName}</h3>
            <Star className="w-5 h-5 text-gold-500" />
          </div>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            منصة السحوبات الأولى في المملكة. اشترِ بطاقتك وانتظر حظك!
          </p>
          <div className="flex items-center justify-center gap-1 text-gray-500 text-xs">
            <span>صُنع بـ</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>© {new Date().getFullYear()} {settings.siteName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
