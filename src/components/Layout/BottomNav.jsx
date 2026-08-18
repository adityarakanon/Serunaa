import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Calendar, DollarSign, Bell, User } from 'lucide-react';
import { useNotifications } from '../../features/notifications/hooks/useNotifications';
import { useAuth } from '../../features/auth/hooks/useAuth';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { unreadCount } = useNotifications(user?.id || 'default');

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/timeline', icon: Calendar, label: 'Timeline' },
    { path: '/budget', icon: DollarSign, label: 'Budget' },
    { path: '/notifications', icon: Bell, label: 'Notifikasi', badge: unreadCount },
    { path: '/profile', icon: User, label: 'Profil' },
  ];

  return (
    <div className="fixed bottom-3 left-0 right-0 z-30 px-3 pointer-events-none md:hidden">
      <nav className="max-w-md mx-auto bg-[#267C46] rounded-full p-1.5 shadow-xl pointer-events-auto flex items-center justify-around border border-emerald-600/30">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`transition-all duration-200 flex items-center relative ${
                isActive
                  ? 'bg-white text-[#267C46] rounded-full px-3 py-2 shadow-sm font-bold text-xs space-x-1.5'
                  : 'text-white/80 hover:text-white p-2.5 rounded-full hover:bg-white/10'
              }`}
              title={item.label}
              aria-label={item.label}
            >
              <div className="relative">
                <Icon 
                  className={`w-5 h-5 ${isActive ? 'text-[#267C46]' : 'text-white'}`} 
                />
                {!!item.badge && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-[#267C46]" />
                )}
              </div>
              {isActive && (
                <span className="text-[11px] font-bold tracking-tight text-[#267C46]">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
