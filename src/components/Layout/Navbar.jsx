import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Download, Eye, EyeOff, Home, Calendar, DollarSign, Bell, User } from 'lucide-react';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { useNotifications } from '../../features/notifications/hooks/useNotifications';
import { exportAllToExcel } from '../../utils/excelExport';
import PhaseSelector from '../Common/PhaseSelector';

export default function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { isHidden, togglePrivacy } = usePrivacy();
  const { unreadCount } = useNotifications(user?.id || 'default');
  const [exporting, setExporting] = useState(false);

  const userName = (user?.displayName && !user.displayName.toLowerCase().includes('mariam')) 
    ? user.displayName 
    : 'Shiva & Raka';
  const initial = userName.charAt(0).toUpperCase();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/timeline', icon: Calendar, label: 'Timeline' },
    { path: '/budget', icon: DollarSign, label: 'Budget' },
    { path: '/notifications', icon: Bell, label: 'Notifikasi', badge: unreadCount },
    { path: '/profile', icon: User, label: 'Profil' },
  ];

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportAllToExcel(user?.uid);
    } catch (err) {
      alert('Gagal mengekspor data Excel. Silakan coba lagi.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-40 border-b border-slate-100/80">
      <div className="max-w-md md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 md:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <img 
            src="/seruna_logo_asset2.png" 
            alt="Seruna Wedding Plan" 
            onClick={() => navigate('/')}
            className="h-10 w-auto object-contain mix-blend-multiply cursor-pointer"
          />
        </div>

        {/* Center Desktop Navigation Bar */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 relative ${
                  isActive
                    ? 'bg-[#267C46] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#267C46] hover:bg-emerald-50'
                }`}
              >
                <div className="relative">
                  <Icon className="w-4 h-4" />
                  {!!item.badge && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full" />
                  )}
                </div>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Export Excel Button, Privacy Toggle Button, Menu & Avatar */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {/* Export Excel Button */}
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center space-x-1 bg-[#267C46] hover:bg-[#1d6337] active:scale-95 text-white px-2.5 py-1.5 rounded-full shadow-xs transition-all font-bold text-[11px]"
            title="Export Semua Data ke 1 File Excel (Multisheet)"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">{exporting ? 'Proses...' : 'Excel'}</span>
          </button>

          {/* Hide / Unhide Money Privacy Button */}
          <button
            onClick={togglePrivacy}
            className={`flex items-center space-x-1 sm:space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border text-[11px] sm:text-xs font-bold transition-all shadow-xs ${
              isHidden 
                ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' 
                : 'bg-emerald-50 text-[#267C46] border-emerald-100/80 hover:bg-emerald-100'
            }`}
            title={isHidden ? "Tampilkan Anggaran Uang (Mode Privat Aktif)" : "Sembunyikan Anggaran Uang (Mode Publik)"}
            aria-label="Toggle Hide/Unhide Money"
          >
            {isHidden ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="hidden xs:inline">Privat</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-[#267C46] shrink-0" />
                <span className="hidden xs:inline">Publik</span>
              </>
            )}
          </button>

          {/* Hamburger Menu Button */}
          <button
            onClick={onMenuClick}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100/80 hover:bg-emerald-50 text-slate-600 hover:text-[#267C46] transition-all flex items-center justify-center"
            aria-label="Menu"
          >
            <Menu className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* User Avatar Circle */}
          <div className="relative">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[2px] border-[#267C46] bg-white text-[#267C46] flex items-center justify-center font-bold text-sm shadow-sm">
              <span>{initial}</span>
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#267C46] rounded-full border-[1.5px] border-white"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
