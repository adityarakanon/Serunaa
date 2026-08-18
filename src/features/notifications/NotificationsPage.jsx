import { useState } from 'react';
import { 
  Bell, 
  Clock, 
  Users, 
  Building2, 
  Heart, 
  CheckCircle2, 
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from './hooks/useNotifications';
import { useAuth } from '../auth/hooks/useAuth';
import SearchInput from '../../components/Common/SearchInput';

export default function Notifications() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notifications, unreadCount, markAllAsRead, markAsRead, loading } = useNotifications(user?.id || 'default');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const getNotificationStyle = (type, category) => {
    if (type === 'deadline' || category === 'Deadline') {
      return { icon: Clock, color: 'bg-rose-50 text-rose-600 border-rose-100' };
    }
    if (type === 'rsvp' || category === 'RSVP') {
      return { icon: Users, color: 'bg-emerald-50 text-[#267C46] border-emerald-100' };
    }
    if (type === 'vendor' || category === 'Vendor') {
      return { icon: Building2, color: 'bg-blue-50 text-blue-600 border-blue-100' };
    }
    if (type === 'pasangan' || category === 'Pasangan' || category === 'Aktivitas') {
      return { icon: Heart, color: 'bg-amber-50 text-amber-600 border-amber-100' };
    }
    return { icon: Calendar, color: 'bg-purple-50 text-purple-600 border-purple-100' };
  };

  const handleNotificationClick = (item) => {
    if (item.isUnread) {
      markAsRead(item.id);
    }
    if (item.link) {
      navigate(item.link);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    const matchesCategory = activeFilter === 'Semua' 
      ? true 
      : (n.category === activeFilter || (activeFilter === 'Pasangan' && n.category === 'Aktivitas'));

    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesCategory;

    const titleMatch = n.title?.toLowerCase().includes(query);
    const descMatch = n.desc?.toLowerCase().includes(query);
    const categoryMatch = n.category?.toLowerCase().includes(query);

    return matchesCategory && (titleMatch || descMatch || categoryMatch);
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#267C46] flex items-center justify-center mr-2">
              <Bell className="w-5 h-5 stroke-[2.2]" />
            </div>
            Pusat Notifikasi
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Reminder deadline, RSVP, vendor & aktivitas submit
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-[11px] font-bold text-[#267C46] hover:underline flex items-center space-x-1 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Tandai Dibaca</span>
          </button>
        )}
      </div>

      {/* Search Bar */}
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm('')}
        placeholder="Cari notifikasi..."
      />

      {/* Filter Tabs */}
      <div className="bg-white rounded-3xl p-3 shadow-card border border-emerald-100/60 overflow-x-auto no-scrollbar">
        <div className="flex space-x-2 min-w-max">
          {['Semua', 'Deadline', 'RSVP', 'Vendor', 'Aktivitas'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === cat
                  ? 'bg-[#267C46] text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-[#267C46]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {loading ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">Memuat notifikasi...</p>
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm 
                ? `Tidak ada notifikasi yang cocok dengan "${searchTerm}"`
                : 'Belum ada notifikasi pada kategori ini'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((item) => {
            const { icon: Icon, color } = getNotificationStyle(item.type, item.category);
            return (
              <div
                key={item.id}
                onClick={() => handleNotificationClick(item)}
                className={`bg-white rounded-3xl p-4 shadow-card border transition-all cursor-pointer card-hover relative overflow-hidden ${
                  item.isUnread ? 'border-[#267C46] ring-1 ring-[#267C46]/20 bg-emerald-50/10' : 'border-emerald-100/60'
                }`}
              >
                {item.isUnread && (
                  <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-[#267C46] animate-pulse" />
                )}
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${color}`}>
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center space-x-2 mb-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-slate-400">• {item.time}</span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-xs sm:text-sm mb-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 self-center shrink-0" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
