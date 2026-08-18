import { useState } from 'react';
import { 
  User, 
  Heart, 
  Download, 
  Eye, 
  EyeOff, 
  LogOut, 
  Calendar, 
  FileSpreadsheet,
  CheckCircle2,
  Edit2,
  X,
  Save,
  Gem,
  Sparkles,
  Plane,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { usePhase } from '../../context/PhaseContext';
import { exportAllToExcel } from '../../utils/excelExport';
import PhaseIcon, { CincinIcon, BouquetIcon, PesawatIcon } from '../../components/Common/PhaseIcon';

export default function Profile() {
  const { user, logout } = useAuth();
  const { isHidden, togglePrivacy } = usePrivacy();
  const { phaseDates, updatePhaseDate, resetPhaseDate, calculateDaysUntil, PHASES, PHASE_CONFIG } = usePhase();
  const [exporting, setExporting] = useState(false);

  const [editingPhaseId, setEditingPhaseId] = useState(null);
  const [tempDate, setTempDate] = useState('');

  const userName = (user?.displayName && !user.displayName.toLowerCase().includes('mariam')) 
    ? user.displayName 
    : 'Shiva & Raka';
  const initial = userName.charAt(0).toUpperCase();

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return 'Belum Diatur';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return 'Belum Diatur';
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  const formatDaysDisplay = (dateStr) => {
    const days = calculateDaysUntil(dateStr);
    return days !== null ? `${days} Hari Lagi` : 'Belum Diatur';
  };

  const handleOpenEdit = (phaseId) => {
    setEditingPhaseId(phaseId);
    setTempDate(phaseDates[phaseId] || '');
  };

  const handleSavePhaseDate = (e) => {
    e.preventDefault();
    if (!editingPhaseId) return;
    updatePhaseDate(editingPhaseId, tempDate);
    setEditingPhaseId(null);
  };

  const handleResetPhaseDate = () => {
    if (!editingPhaseId) return;
    resetPhaseDate(editingPhaseId);
    setTempDate('');
    setEditingPhaseId(null);
  };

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
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-slate-800 flex items-center">
          <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#267C46] flex items-center justify-center mr-2">
            <User className="w-5 h-5 stroke-[2.2]" />
          </div>
          Profil & Pengaturan
        </h1>
        <p className="text-[11px] font-medium text-slate-400 mt-0.5">
          Akun, tanggal acara per tahap, privasi & ekspor data
        </p>
      </div>

      {/* Responsive Desktop 2-Column Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        {/* Left Column: Profile Card, Ekspor Data & Logout */}
        <div className="space-y-4">
          {/* Profile Card */}
          <div className="bg-white rounded-3xl p-5 shadow-card border border-emerald-100/60 relative overflow-hidden">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-[#267C46] bg-emerald-50 text-[#267C46] flex items-center justify-center font-extrabold text-xl shadow-sm">
                  {initial}
                </div>
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#267C46] rounded-full border-2 border-white flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#267C46] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                  Seruna Couple
                </span>
                <h2 className="text-base font-extrabold text-slate-800 mt-1">
                  {userName}
                </h2>
                <p className="text-xs text-slate-400 font-medium">
                  {user?.email || 'seruna.wedding@gmail.com'}
                </p>
              </div>
            </div>

            {/* Wedding Date Countdown Banner */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-100/80">
              <div>
                <div className="flex items-center space-x-1.5 text-xs font-bold text-[#267C46]">
                  <Calendar className="w-4 h-4" />
                  <span>Hari-H Pernikahan</span>
                </div>
                <p className="text-[11px] font-semibold text-slate-600 mt-0.5">
                  {formatDateDisplay(phaseDates[PHASES.PERNIKAHAN])}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-extrabold text-[#267C46] bg-white px-3 py-1.5 rounded-full shadow-xs">
                  {formatDaysDisplay(phaseDates[PHASES.PERNIKAHAN])}
                </span>
                <button
                  onClick={() => handleOpenEdit(PHASES.PERNIKAHAN)}
                  className="p-1.5 rounded-full bg-white hover:bg-emerald-100 text-[#267C46] transition-colors shadow-xs"
                  title="Edit Tanggal Pernikahan"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Ekspor Data */}
          <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
              Pusat Ekspor & Laporan
            </h3>

            <button
              onClick={handleExport}
              disabled={exporting}
              className="w-full flex items-center justify-between p-3 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100 text-[#267C46] transition-all border border-emerald-100"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#267C46] text-white flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-slate-800">Export Semua Data Excel</h4>
                  <p className="text-[10px] text-slate-500 font-medium">Multisheet (Budget, Tamu, Vendor, Seserahan, Mahar)</p>
                </div>
              </div>
              <Download className="w-4 h-4 text-[#267C46] shrink-0" />
            </button>
          </div>

          {/* Footer Info & Logout */}
          <div className="space-y-3 pt-2">
            <div className="bg-emerald-50/80 rounded-2xl p-3.5 border border-emerald-100/80 flex items-center space-x-3">
              <Heart className="w-4 h-4 text-[#267C46] shrink-0" fill="#267C46" />
              <p className="text-xs text-emerald-800 font-bold">
                Seruna Wedding Planner v1.0
              </p>
            </div>

            <button
              onClick={logout}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-xs transition-all border border-rose-100"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar dari Akun</span>
            </button>
          </div>
        </div>

        {/* Right Column: Pengaturan Tanggal Per Tahap & Privasi */}
        <div className="space-y-4">
          {/* Pengaturan Tanggal Per Tahap Card */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-emerald-100/60 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
              Pengaturan Tanggal Acara Per Tahap
            </h3>

            <div className="space-y-2.5">
              {/* Tanggal Lamaran */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#267C46] flex items-center justify-center shrink-0">
                    <CincinIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800">Tanggal Acara Lamaran</h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                      {formatDateDisplay(phaseDates[PHASES.LAMARAN])} ({formatDaysDisplay(phaseDates[PHASES.LAMARAN])})
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleOpenEdit(PHASES.LAMARAN)}
                  className="p-2 rounded-xl bg-white hover:bg-emerald-50 text-[#267C46] font-bold text-xs transition-all border border-slate-200 shrink-0"
                >
                  Ubah
                </button>
              </div>

              {/* Tanggal Pernikahan */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#267C46] flex items-center justify-center shrink-0">
                    <BouquetIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800">Tanggal Hari-H Pernikahan</h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                      {formatDateDisplay(phaseDates[PHASES.PERNIKAHAN])} ({formatDaysDisplay(phaseDates[PHASES.PERNIKAHAN])})
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleOpenEdit(PHASES.PERNIKAHAN)}
                  className="p-2 rounded-xl bg-white hover:bg-emerald-50 text-[#267C46] font-bold text-xs transition-all border border-slate-200 shrink-0"
                >
                  Ubah
                </button>
              </div>

              {/* Tanggal Honeymoon */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#267C46] flex items-center justify-center shrink-0">
                    <PesawatIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800">Tanggal Honeymoon / Liburan</h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                      {formatDateDisplay(phaseDates[PHASES.AFTER_WEDDING])} ({formatDaysDisplay(phaseDates[PHASES.AFTER_WEDDING])})
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleOpenEdit(PHASES.AFTER_WEDDING)}
                  className="p-2 rounded-xl bg-white hover:bg-emerald-50 text-[#267C46] font-bold text-xs transition-all border border-slate-200 shrink-0"
                >
                  Ubah
                </button>
              </div>
            </div>
          </div>

          {/* Pengaturan Privasi */}
          <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
              Pengaturan Privasi (Mode Publik)
            </h3>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  {isHidden ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Sensor Nominal Uang</h4>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {isHidden ? 'Privat (Nominal disamarkan)' : 'Publik (Nominal ditampilkan)'}
                  </p>
                </div>
              </div>
              <button
                onClick={togglePrivacy}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all shrink-0 ${
                  isHidden 
                    ? 'bg-amber-500 text-white shadow-sm' 
                    : 'bg-slate-200 text-slate-700 hover:bg-emerald-100 hover:text-[#267C46]'
                }`}
              >
                {isHidden ? 'Aktif' : 'Matikan'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Edit Tanggal Per Tahap */}
      {editingPhaseId && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl border border-emerald-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-800 flex items-center">
                <PhaseIcon phaseId={editingPhaseId} className="w-5 h-5 text-[#267C46] mr-2" />
                Edit {PHASE_CONFIG[editingPhaseId]?.dateLabel}
              </h3>
              <button
                type="button"
                onClick={() => setEditingPhaseId(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePhaseDate} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Pilih {PHASE_CONFIG[editingPhaseId]?.dateLabel}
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
              </div>

              {tempDate ? (
                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 text-xs font-medium text-emerald-800 flex items-center justify-between">
                  <span>Hasil Hitung Mundur:</span>
                  <span className="font-extrabold text-[#267C46]">
                    {formatDaysDisplay(tempDate)}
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
                  onClick={handleResetPhaseDate}
                  className="px-3.5 py-3 rounded-full border border-rose-200 text-rose-600 font-bold text-xs hover:bg-rose-50 transition-colors flex items-center justify-center space-x-1"
                  title="Reset Tanggal"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-[#267C46] hover:bg-[#1d6337] text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center space-x-1"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
