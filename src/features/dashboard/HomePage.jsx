import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckSquare, 
  Heart,
  Calendar,
  CalendarCheck,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Edit2,
  X,
  Save,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { usePhase } from '../../context/PhaseContext';
import { useDashboardStats } from './hooks/useDashboardStats';
import { formatCurrency } from '../../utils/formatters';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import PhaseIcon from '../../components/Common/PhaseIcon';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const { 
    activePhase, 
    currentPhaseConfig, 
    currentProgress, 
    currentDate,
    currentDaysUntil,
    phaseDates,
    updateProgress, 
    updatePhaseDate,
    resetPhaseDate,
    calculateDaysUntil,
    PHASES 
  } = usePhase();
  const { stats, loading } = useDashboardStats(user?.uid || user?.id);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [tempDate, setTempDate] = useState(currentDate || '');

  const userName = (user?.displayName && !user.displayName.toLowerCase().includes('mariam')) 
    ? user.displayName 
    : 'Shiva & Raka';

  useEffect(() => {
    setTempDate(currentDate || '');
  }, [currentDate, activePhase]);

  // Prompt date modal ONLY when user explicitly switches to a phase that does not have a date set yet
  useEffect(() => {
    const handlePhaseSwitch = (e) => {
      const switchedPhase = e.detail?.phaseId;
      if (switchedPhase && !phaseDates[switchedPhase]) {
        setTempDate('');
        setShowDateModal(true);
      }
    };

    window.addEventListener('phaseSwitchedByUser', handlePhaseSwitch);
    return () => window.removeEventListener('phaseSwitchedByUser', handlePhaseSwitch);
  }, [phaseDates]);

  const handleDismissDateModal = () => {
    sessionStorage.setItem(`seruna_date_prompt_dismissed_${activePhase}`, 'true');
    setShowDateModal(false);
  };

  const setPresetDateMonths = (months) => {
    const d = new Date();
    d.setMonth(d.getMonth() + months);
    setTempDate(d.toISOString().split('T')[0]);
  };

  useEffect(() => {
    if (stats && typeof stats.checklistProgress === 'number') {
      updateProgress(activePhase, stats.checklistProgress);
    }
  }, [stats?.checklistProgress, activePhase]);

  const featuresByPhase = {
    [PHASES.LAMARAN]: [
      { id: 'checklist', label: 'Checklist', iconImg: '/icons/checklist.png', path: '/checklist' },
      { id: 'budget', label: 'Budget', iconImg: '/icons/budget.png', path: '/budget' },
      { id: 'cincin', label: 'Cincin', iconImg: '/icons/mahar.png', path: '/cincin' },
      { id: 'vendors', label: 'Vendor', iconImg: '/icons/vendors.png', path: '/vendors' },
      { id: 'guests', label: 'Tamu', iconImg: '/icons/guests.png', path: '/guests' },
      { id: 'seserahan', label: 'Seserahan', iconImg: '/icons/seserahan.png', path: '/seserahan' },
      { id: 'doc', label: 'Dokumen', iconImg: '/icons/doc.png', path: '/profile' },
    ],
    [PHASES.PERNIKAHAN]: [
      { id: 'checklist', label: 'Checklist', iconImg: '/icons/checklist.png', path: '/checklist' },
      { id: 'budget', label: 'Budget', iconImg: '/icons/budget.png', path: '/budget' },
      { id: 'mahar', label: 'Mahar', iconImg: '/icons/mahar.png', path: '/mahar' },
      { id: 'guests', label: 'Tamu', iconImg: '/icons/guests.png', path: '/guests' },
      { id: 'vendors', label: 'Vendor', iconImg: '/icons/vendors.png', path: '/vendors' },
      { id: 'seserahan', label: 'Seserahan', iconImg: '/icons/seserahan.png', path: '/seserahan' },
      { id: 'kuadoc', label: 'KUA Doc', iconImg: '/icons/kuadoc.png', path: '/administrasi' },
      { id: 'doc', label: 'Doc', iconImg: '/icons/doc.png', path: '/profile' },
    ],
    [PHASES.AFTER_WEDDING]: [
      { id: 'keuangan', label: 'Keuangan', iconImg: '/icons/budget.png', path: '/keuangan' },
      { id: 'wishlist', label: 'Wishlist', iconImg: '/icons/seserahan.png', path: '/wishlist' },
      { id: 'arsip', label: 'Arsip', iconImg: '/icons/doc.png', path: '/arsip' },
      { id: 'anniversary', label: 'Anniversary', iconImg: '/icons/doc.png', path: '/anniversary' },
      { id: 'honeymoon', label: 'Honeymoon', iconImg: '/icons/vendors.png', path: '/honeymoon' },
    ],
  };

  const featureCategories = featuresByPhase[activePhase] || featuresByPhase[PHASES.PERNIKAHAN];

  if (loading) {
    return <LoadingSpinner />;
  }

  const displayedProgress = stats?.checklistProgress ?? 0;

  const handleSavePhaseDate = (e) => {
    e.preventDefault();
    updatePhaseDate(activePhase, tempDate);
    setShowDateModal(false);
  };

  const handleResetDate = () => {
    resetPhaseDate(activePhase);
    setTempDate('');
    setShowDateModal(false);
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return 'Belum Diatur';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return 'Belum Diatur';
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  const badgeDisplayText = currentDaysUntil !== null
    ? `${currentDaysUntil} Hari Lagi`
    : 'Atur Tanggal';

  return (
    <div className="space-y-5 max-w-4xl mx-auto pb-4">
      {/* User Greeting Section */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C2A23] leading-tight">
          Hi, {userName}!
        </h1>
        <p className="text-xs font-medium text-slate-400 mt-0.5">
          Inspiration for your journey
        </p>
      </div>

      {/* Dynamic Main Banner Card per Phase */}
      <div className="relative overflow-visible bg-[#267C46] rounded-3xl p-5 sm:p-6 text-white shadow-sm flex items-center justify-between min-h-[175px] sm:min-h-[200px]">
        {/* Left Side Content */}
        <div className="relative z-10 w-[60%] sm:w-[65%]">
          {/* Interactive Date Badge Button */}
          <button
            type="button"
            onClick={() => {
              setTempDate(currentDate || '');
              setShowDateModal(true);
            }}
            className="flex items-center space-x-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-md px-3 py-1 rounded-full w-fit mb-2 sm:mb-3 transition-all cursor-pointer group shadow-xs border border-white/10"
            title={`Atur/Ubah ${currentPhaseConfig.dateLabel}`}
          >
            <Calendar className="w-3.5 h-3.5 text-white shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold text-white tracking-wide">
              {badgeDisplayText}
            </span>
            <Edit2 className="w-3 h-3 text-white/80 group-hover:text-white shrink-0 ml-0.5" />
          </button>

          <h2 className="text-base sm:text-xl font-extrabold mb-1.5 sm:mb-2 leading-tight text-white tracking-tight">
            {currentPhaseConfig.heroTitle}
          </h2>
          <p className="text-[10px] sm:text-xs text-emerald-100 mb-3 sm:mb-4 font-medium leading-relaxed max-w-sm">
            {currentPhaseConfig.heroDesc}
          </p>
          <button 
            onClick={() => {
              if (activePhase === PHASES.AFTER_WEDDING) navigate('/keuangan');
              else navigate('/checklist');
            }}
            className="bg-white text-[#267C46] hover:bg-emerald-50 px-4 py-2 sm:px-5 sm:py-2 rounded-full text-xs font-bold shadow-md transition-all flex items-center space-x-1"
          >
            <span>Lihat Progress ({displayedProgress}%)</span>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>

        {/* Right Side 3D Asset Image */}
        <div className="absolute right-[-8px] sm:right-[-12px] bottom-[-10px] sm:bottom-[-14px] z-10 w-[45%] max-w-[260px] pointer-events-none flex justify-end items-end">
          <img 
            src="/wedding_3d_asset.png" 
            alt="3D Calendar & Rings Asset"
            className="w-full h-auto object-contain filter drop-shadow-lg transform scale-110 translate-x-2 translate-y-1"
          />
        </div>
      </div>

      {/* 3D Feature Icons Section for Active Phase */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-emerald-100/60 space-y-3.5">
        <div className="flex items-center justify-between px-1">
          <div>
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Fitur Utama ({currentPhaseConfig.title})
            </h3>
            <p className="text-[10px] font-medium text-slate-400 mt-0.5">
              {featureCategories.length} Modul {currentPhaseConfig.title}
            </p>
          </div>
          {featureCategories.length > 5 && (
            <button
              onClick={() => setShowAllFeatures(!showAllFeatures)}
              className="text-xs font-bold text-[#267C46] hover:bg-emerald-100/80 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100/80 transition-all flex items-center space-x-1 shadow-xs"
            >
              <span>{showAllFeatures ? 'Sembunyikan' : 'Lihat Semua'}</span>
              {showAllFeatures ? (
                <ChevronUp className="w-3.5 h-3.5 stroke-[2.5]" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
              )}
            </button>
          )}
        </div>

        {/* Row 1: Top 5 Features */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-4 text-center items-start">
          {featureCategories.slice(0, 5).map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(cat.path)}
              className="flex flex-col items-center group transition-all p-0.5 rounded-2xl w-full min-w-0"
            >
              <div className="w-15 h-15 sm:w-20 sm:h-20 flex items-center justify-center p-0.5 transition-all">
                <img 
                  src={cat.iconImg} 
                  alt={cat.label} 
                  className="w-full h-full object-contain filter drop-shadow-sm group-hover:scale-110 transition-transform" 
                />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-[#267C46] mt-1.5 leading-tight tracking-tight text-center w-full truncate px-0.5">
                {cat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Row 2: Remaining Features (If more than 5) */}
        {featureCategories.length > 5 && (
          <div 
            className={`grid grid-cols-5 gap-1.5 sm:gap-4 text-center items-start transition-all duration-300 ease-out overflow-hidden ${
              showAllFeatures 
                ? 'max-h-[160px] opacity-100 translate-y-0 mt-2 sm:mt-3' 
                : 'max-h-0 opacity-0 -translate-y-2 mt-0 pointer-events-none'
            }`}
          >
            {featureCategories.slice(5).map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate(cat.path)}
                className="flex flex-col items-center group transition-all p-0.5 rounded-2xl w-full min-w-0"
              >
                <div className="w-15 h-15 sm:w-20 sm:h-20 flex items-center justify-center p-0.5 transition-all">
                  <img 
                    src={cat.iconImg} 
                    alt={cat.label} 
                    className="w-full h-full object-contain filter drop-shadow-sm group-hover:scale-110 transition-transform" 
                  />
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-[#267C46] mt-1.5 leading-tight tracking-tight text-center w-full truncate px-0.5">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Target & Agenda Bulan Ini Card */}
      <div 
        onClick={() => navigate(activePhase === PHASES.AFTER_WEDDING ? '/keuangan' : '/checklist')}
        className="bg-white rounded-3xl p-4 shadow-sm border border-emerald-100/80 flex items-center justify-between space-x-3 cursor-pointer hover:border-[#267C46] transition-all group min-w-0"
      >
        <div className="flex items-start space-x-3 min-w-0 flex-1">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-emerald-50 text-[#267C46] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#267C46] group-hover:text-white transition-colors">
            <CalendarCheck className="w-5 h-5 stroke-[2]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5 mb-1">
              <h4 className="text-xs font-bold text-slate-800 truncate">
                Target Bulan Ini ({currentPhaseConfig.title})
              </h4>
              <span className="text-[10px] font-bold text-[#267C46] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 whitespace-nowrap shrink-0">
                Fokus Utama
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              {activePhase === PHASES.LAMARAN && 'Fokus bulan ini: Fitting busana lamaran, DP vendor dekorasi, & kepastian ukuran cincin tunangan.'}
              {activePhase === PHASES.PERNIKAHAN && 'Fokus bulan ini: Fitting busana kebaya akad, pembayaran DP vendor katering, & mencicil 5 box seserahan.'}
              {activePhase === PHASES.AFTER_WEDDING && 'Fokus bulan ini: Menabung dana darurat rumah tangga, pelunasan perlengkapan dapur, & booking honeymoon Bali.'}
            </p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#267C46] shrink-0 transition-colors" />
      </div>

      {/* Section: Ringkasan (Di Bawah untuk Web / Tablet / PC / Laptop) */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-base font-bold text-slate-800 tracking-tight">
            Ringkasan {currentPhaseConfig.title}
          </h3>
          <button 
            onClick={() => navigate(activePhase === PHASES.AFTER_WEDDING ? '/keuangan' : '/budget')}
            className="text-xs font-bold text-[#267C46] hover:underline"
          >
            View all
          </button>
        </div>

        {/* Budget Card Overview */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-emerald-100/60">
          <div className="relative rounded-2xl bg-[#237346] p-5 sm:p-6 text-white flex flex-col justify-between mb-3 min-h-[135px]">
            <div className="flex justify-between items-start">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-medium text-white">
                Budget Overview ({currentPhaseConfig.title})
              </span>
              <div className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-rose-500">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              </div>
            </div>
            <div>
              <p className="text-xs text-emerald-100 font-medium">Total Estimasi Budget</p>
              <p className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                {formatCurrency(stats.totalEstimasi, isHidden)}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between px-2 pt-1">
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Target Anggaran {currentPhaseConfig.title}</h4>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Jakarta, Indonesia</p>
            </div>
            <div className="text-right">
              <span className="text-sm sm:text-base font-extrabold text-[#267C46]">
                {formatCurrency(stats.totalEstimasi, isHidden)}
              </span>
              <span className="text-[10px] text-slate-400 block text-right">/total</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Edit Tanggal Per Tahap */}
      {showDateModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl border border-emerald-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-800 flex items-center">
                <PhaseIcon phaseId={activePhase} className="w-5 h-5 text-[#267C46] mr-2" />
                Atur {currentPhaseConfig.dateLabel}
              </h3>
              <button
                type="button"
                onClick={handleDismissDateModal}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePhaseDate} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Pilih {currentPhaseConfig.dateLabel}
                  </label>
                  {tempDate && (
                    <button
                      type="button"
                      onClick={() => setTempDate('')}
                      className="text-[11px] font-bold text-rose-500 hover:underline flex items-center space-x-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Kosongkan</span>
                    </button>
                  )}
                </div>
                <div className="relative flex items-center min-w-0 w-full">
                  <div className="absolute left-3.5 pointer-events-none text-slate-400 z-10">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <input
                    type="date"
                    value={tempDate}
                    onChange={(e) => setTempDate(e.target.value)}
                    className="w-full h-11 sm:h-12 min-h-[46px] box-border min-w-0 max-w-full pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-800 focus:bg-white focus:border-[#267C46] focus:outline-none transition-all"
                  />
                  {!tempDate && (
                    <span className="absolute left-10 pointer-events-none text-xs font-medium text-slate-400 z-10">
                      dd/mm/yyyy
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 font-medium mt-1">
                  Saat ini: {formatDateDisplay(currentDate)}
                </p>

                {/* Quick Date Presets */}
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-500 shrink-0">Pilih Cepat:</span>
                  <button
                    type="button"
                    onClick={() => setPresetDateMonths(3)}
                    className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#267C46] border border-emerald-200/80 rounded-full text-[11px] font-bold transition-all cursor-pointer"
                  >
                    +3 Bulan
                  </button>
                  <button
                    type="button"
                    onClick={() => setPresetDateMonths(6)}
                    className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#267C46] border border-emerald-200/80 rounded-full text-[11px] font-bold transition-all cursor-pointer"
                  >
                    +6 Bulan
                  </button>
                  <button
                    type="button"
                    onClick={() => setPresetDateMonths(12)}
                    className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#267C46] border border-emerald-200/80 rounded-full text-[11px] font-bold transition-all cursor-pointer"
                  >
                    +1 Tahun
                  </button>
                </div>
              </div>

              {tempDate ? (
                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 text-xs font-medium text-emerald-800 flex items-center justify-between">
                  <span>Hitung Mundur:</span>
                  <span className="font-extrabold text-[#267C46]">
                    {calculateDaysUntil(tempDate)} Hari Lagi
                  </span>
                </div>
              ) : (
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs font-medium text-slate-500 text-center">
                  Belum ada tanggal yang dipilih
                </div>
              )}

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={handleDismissDateModal}
                  className="px-4 py-3 rounded-full border border-slate-200 text-slate-500 hover:text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span>Nanti Saja</span>
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-[#267C46] hover:bg-[#1d6337] text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Tanggal</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
