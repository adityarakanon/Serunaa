import { useState, useEffect } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  CheckSquare, 
  Award, 
  Building2, 
  Users, 
  Heart, 
  FileText,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SearchInput from '../../components/Common/SearchInput';
import { useAuth } from '../auth/hooks/useAuth';
import { checklistService } from '../checklist/services/checklistService';
import { maharService } from '../mahar/services/maharService';
import { vendorService } from '../vendor/services/vendorService';
import { guestService } from '../guest/services/guestService';
import { seserahanService } from '../seserahan/services/seserahanService';
import { administrasiService } from '../administrasi/services/administrasiService';

import { usePhase, PHASES } from '../../context/PhaseContext';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

const DEFAULT_SHIVARAKA_MILESTONES = [
  { id: 1, month: 'H-6 Bulan', title: 'Penentuan Tanggal & Budget Utama', desc: 'Menentukan tanggal nikah & batas budget bersama keluarga.', status: 'completed' },
  { id: 2, month: 'H-5 Bulan', title: 'Booking Venue & Katering Utama', desc: 'Down payment ballroom & paket katering 800 pax.', status: 'completed' },
  { id: 3, month: 'H-4 Bulan', title: 'Booking WO, MUA, Foto & Dekorasi', desc: 'Finalisasi konsep dekorasi garden & tim dokumentasi.', status: 'completed' },
  { id: 4, month: 'H-3 Bulan', title: 'Fitting Busana & Pembelian Seserahan', desc: 'Fitting kebaya akad & mencicil 5 box seserahan.', status: 'in_progress' },
  { id: 5, month: 'H-2 Bulan', title: 'Pendaftaran KUA & Cetak Undangan', desc: 'Mengurus berkas N1-N4 & mencetak 400 lembar undangan.', status: 'pending' },
  { id: 6, month: 'H-1 Bulan', title: 'Sebar Undangan & Technical Meeting', desc: 'Distribusi undangan fisik & rundown bersama WO.', status: 'pending' },
  { id: 7, month: 'H-1 Minggu', title: 'Final Rehearsal & Gelar Tikar', desc: 'Gladibersih, perawatan pengantin, & istirahat cukup.', status: 'pending' },
];

const DEFAULT_CLEAN_MILESTONES = [
  { id: 1, month: 'H-6 Bulan', title: 'Penentuan Tanggal & Budget Utama', desc: 'Menentukan tanggal nikah & batas budget bersama keluarga.', status: 'pending' },
  { id: 2, month: 'H-5 Bulan', title: 'Booking Venue & Katering Utama', desc: 'Down payment ballroom & paket katering 800 pax.', status: 'pending' },
  { id: 3, month: 'H-4 Bulan', title: 'Booking WO, MUA, Foto & Dekorasi', desc: 'Finalisasi konsep dekorasi garden & tim dokumentasi.', status: 'pending' },
  { id: 4, month: 'H-3 Bulan', title: 'Fitting Busana & Pembelian Seserahan', desc: 'Fitting kebaya akad & mencicil 5 box seserahan.', status: 'pending' },
  { id: 5, month: 'H-2 Bulan', title: 'Pendaftaran KUA & Cetak Undangan', desc: 'Mengurus berkas N1-N4 & mencetak 400 lembar undangan.', status: 'pending' },
  { id: 6, month: 'H-1 Bulan', title: 'Sebar Undangan & Technical Meeting', desc: 'Distribusi undangan fisik & rundown bersama WO.', status: 'pending' },
  { id: 7, month: 'H-1 Minggu', title: 'Final Rehearsal & Gelar Tikar', desc: 'Gladibersih, perawatan pengantin, & istirahat cukup.', status: 'pending' },
];

export default function Timeline() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { activePhase } = usePhase();
  const userId = user?.uid || user?.id || 'default';
  const effectiveUserId = activePhase === PHASES.PERNIKAHAN ? userId : `${userId}_${activePhase}`;
  const isFullSample = isFullSampleUser(userId) && activePhase === PHASES.PERNIKAHAN;

  const [searchTerm, setSearchTerm] = useState('');

  const [milestones, setMilestones] = useState(() => {
    try {
      const stored = localStorage.getItem(`seruna_milestones_${effectiveUserId}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === 7) return parsed;
      }
    } catch (e) {}
    return isFullSample ? DEFAULT_SHIVARAKA_MILESTONES : DEFAULT_CLEAN_MILESTONES;
  });

  const [moduleCounts, setModuleCounts] = useState({
    checklist: isFullSample ? '48/60 Selesai' : '0/60 Selesai',
    mahar: isFullSample ? '100% Siap' : '0% Siap',
    vendors: isFullSample ? '8 Terpilih' : '0 Terpilih',
    guests: isFullSample ? '400 Terdaftar' : '0 Terdaftar',
    seserahan: isFullSample ? '5 Box Siap' : '0 Box Siap',
    administrasi: isFullSample ? '15/30 Berkas Ready' : '0/30 Berkas Ready'
  });

  useEffect(() => {
    let isMounted = true;
    const fetchCounts = async () => {
      try {
        const [checklists, mahars, vendors, guests, seserahans, admins] = await Promise.all([
          checklistService.getAll(effectiveUserId),
          maharService.getAll(effectiveUserId),
          vendorService.getAll(effectiveUserId),
          guestService.getAll(effectiveUserId),
          seserahanService.getAll(effectiveUserId),
          administrasiService.getAll(effectiveUserId)
        ]);

        if (!isMounted) return;

        // 1. Checklist count
        const completedChecklist = (checklists || []).filter(c => c.isCompleted || c.is_completed).length;
        const totalChecklist = (checklists || []).length;
        const checklistStr = totalChecklist > 0 ? `${completedChecklist}/${totalChecklist} Selesai` : '0/60 Selesai';

        // 2. Mahar count
        const completedMahar = (mahars || []).filter(m => m.status === 'SIAP' || m.status === 'LUNAS').length;
        const totalMahar = (mahars || []).length;
        const maharPct = totalMahar > 0 ? Math.round((completedMahar / totalMahar) * 100) : 0;
        const maharStr = `${maharPct}% Siap`;

        // 3. Vendor count
        const selectedVendors = (vendors || []).filter(v => v.isSelected || v.is_selected).length;
        const vendorStr = `${selectedVendors} Terpilih`;

        // 4. Guest count
        const guestStr = `${(guests || []).length} Terdaftar`;

        // 5. Seserahan count
        const completedSeserahan = (seserahans || []).filter(s => s.status === 'SIAP' || s.status === 'LUNAS').length;
        const seserahanStr = `${completedSeserahan} Box Siap`;

        // 6. KUA / Administrasi count
        const completedAdmin = (admins || []).filter(a => a.isCompleted || a.is_completed).length;
        const totalAdmin = (admins || []).length;
        const adminStr = totalAdmin > 0 ? `${completedAdmin}/${totalAdmin} Berkas Ready` : '0/30 Berkas Ready';

        setModuleCounts({
          checklist: checklistStr,
          mahar: maharStr,
          vendors: vendorStr,
          guests: guestStr,
          seserahan: seserahanStr,
          administrasi: adminStr
        });
      } catch (err) {
        console.warn('Failed to load timeline module counts:', err);
      }
    };

    fetchCounts();
    return () => { isMounted = false; };
  }, [effectiveUserId]);

  const prepModules = [
    { id: 'checklist', label: 'Checklist', icon: CheckSquare, path: '/checklist', count: moduleCounts.checklist, color: 'bg-emerald-50 text-[#267C46]' },
    ...(activePhase !== PHASES.AFTER_WEDDING ? [{ id: 'mahar', label: 'Mahar', icon: Award, path: '/mahar', count: moduleCounts.mahar, color: 'bg-purple-50 text-purple-600' }] : []),
    { id: 'vendors', label: 'Vendor', icon: Building2, path: '/vendors', count: moduleCounts.vendors, color: 'bg-blue-50 text-blue-600' },
    { id: 'guests', label: 'Tamu Undangan', icon: Users, path: '/guests', count: moduleCounts.guests, color: 'bg-amber-50 text-amber-600' },
    { id: 'seserahan', label: 'Seserahan', icon: Heart, path: '/seserahan', count: moduleCounts.seserahan, color: 'bg-rose-50 text-rose-500' },
    { id: 'administrasi', label: 'KUA & Legal', icon: FileText, path: '/administrasi', count: moduleCounts.administrasi, color: 'bg-indigo-50 text-indigo-600' },
  ];

  const toggleStatus = (id) => {
    setMilestones(prev => {
      const updated = prev.map(m => {
        if (m.id === id) {
          const nextStatus = m.status === 'completed' ? 'in_progress' : m.status === 'in_progress' ? 'pending' : 'completed';
          return { ...m, status: nextStatus };
        }
        return m;
      });
      try {
        localStorage.setItem(`seruna_milestones_${userId}`, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const completedCount = milestones.filter(m => m.status === 'completed').length;
  const overallProgress = Math.round((completedCount / milestones.length) * 100);

  const filteredMilestones = milestones.filter(m => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return true;
    const titleMatch = m.title?.toLowerCase().includes(query);
    const descMatch = m.desc?.toLowerCase().includes(query);
    const monthMatch = m.month?.toLowerCase().includes(query);
    return titleMatch || descMatch || monthMatch;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-slate-800 flex items-center">
          <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#267C46] flex items-center justify-center mr-2">
            <Calendar className="w-5 h-5 stroke-[2.2]" />
          </div>
          Timeline & Hub Persiapan
        </h1>
        <p className="text-[11px] font-medium text-slate-400 mt-0.5">
          Pusat proses persiapan pernikahan & milestone alur waktu
        </p>
      </div>

      {/* Progress Card Overall */}
      <div className="bg-[#267C46] rounded-3xl p-5 text-white shadow-sm flex items-center justify-between">
        <div>
          <span className="bg-white/20 backdrop-blur-md px-3 py-0.5 rounded-full text-[10px] font-bold text-white tracking-wide">
            Progress Persiapan
          </span>
          <h2 className="text-xl font-extrabold text-white mt-1">
            {overallProgress}% Persiapan Selesai
          </h2>
          <p className="text-xs text-emerald-100 mt-0.5 font-medium">
            {completedCount} dari {milestones.length} milestone utama tercapai
          </p>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center font-extrabold text-xl text-white shrink-0">
          {overallProgress}%
        </div>
      </div>

      {/* Preparation Process Hub Grid */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Proses Persiapan Pernikahan
          </h3>
          <span className="text-[11px] font-bold text-[#267C46]">6 Modul Utama</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {prepModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                onClick={() => navigate(mod.path)}
                className="bg-white rounded-2xl p-3.5 shadow-card border border-emerald-100/60 hover:border-[#267C46] transition-all cursor-pointer card-hover flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${mod.color}`}>
                    <Icon className="w-4 h-4 stroke-[2]" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs">{mod.label}</h4>
                  <p className="text-[10px] font-medium text-slate-400 mt-0.5">{mod.count}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm('')}
        placeholder="Cari milestone..."
      />

      {/* Milestone Roadmap Timeline */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Jadwal Milestone H-6 Bulan s/d Hari-H
          </h3>
        </div>

        {filteredMilestones.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm ? `Tidak ada milestone yang cocok dengan "${searchTerm}"` : 'Belum ada milestone'}
            </p>
          </div>
        ) : (
          <div className="relative pl-6 border-l-2 border-emerald-200 space-y-4">
            {filteredMilestones.map((item) => (
              <div key={item.id} className="relative group">
                {/* Timeline Dot Button */}
                <button
                  onClick={() => toggleStatus(item.id)}
                  title="Klik untuk ubah status"
                  className={`absolute -left-[31px] top-2.5 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center transition-all ${
                    item.status === 'completed' ? 'border-[#267C46] bg-[#267C46]' :
                    item.status === 'in_progress' ? 'border-amber-500 bg-amber-500' :
                    'border-slate-300'
                  }`}
                >
                  {item.status === 'completed' && <CheckCircle2 className="w-3 h-3 text-white" />}
                </button>

                {/* Card Content */}
                <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 card-hover">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      item.status === 'completed' ? 'bg-emerald-50 text-[#267C46] border border-emerald-100' :
                      item.status === 'in_progress' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {item.month}
                    </span>
                    <button
                      onClick={() => toggleStatus(item.id)}
                      className="text-[10px] font-bold text-slate-400 hover:text-[#267C46] flex items-center space-x-1"
                    >
                      <Clock className="w-3 h-3" />
                      <span>
                        {item.status === 'completed' ? 'Selesai' : item.status === 'in_progress' ? 'Berjalan' : 'Mendatang'}
                      </span>
                    </button>
                  </div>
                  <h3 className="font-bold text-slate-800 text-xs sm:text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
