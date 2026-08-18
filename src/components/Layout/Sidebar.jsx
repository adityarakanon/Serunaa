import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Download, LogOut, Heart, Check } from 'lucide-react';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { usePhase } from '../../context/PhaseContext';
import { useDashboardStats } from '../../features/dashboard/hooks/useDashboardStats';
import { exportAllToExcel } from '../../utils/excelExport';
import PhaseIcon from '../Common/PhaseIcon';

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { activePhase, setActivePhase, phaseProgress, updateProgress, PHASES, PHASE_CONFIG } = usePhase();
  const { stats } = useDashboardStats(user?.uid);
  const [exporting, setExporting] = useState(false);

  const userName = (user?.displayName && !user.displayName.toLowerCase().includes('mariam')) 
    ? user.displayName 
    : 'Shiva & Raka';

  // Automatically sync Pernikahan progress percentage from stats
  useEffect(() => {
    if (stats && typeof stats.checklistProgress === 'number') {
      updateProgress(PHASES.PERNIKAHAN, stats.checklistProgress);
    }
  }, [stats?.checklistProgress]);

  const getPhaseIcon = (phaseId, isActive) => {
    return <PhaseIcon phaseId={phaseId} isActive={isActive} />;
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  const handleSelectPhase = (phaseId) => {
    setActivePhase(phaseId);
    navigate('/');
    onClose();
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportAllToExcel(user?.uid);
    } catch (err) {
      alert('Gagal mengekspor data Excel.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-[60] transform transition-transform duration-300 ease-out rounded-l-3xl border-l border-emerald-100 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-5 sm:p-6 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-emerald-100/60 shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#267C46] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                {userName.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm truncate max-w-[150px]">{userName}</h3>
                <p className="text-xs text-[#267C46] font-semibold">Seruna Member</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors flex items-center justify-center"
              aria-label="Tutup Menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 py-5 space-y-4">
            {/* Export Excel Button */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 mb-2">
                Export Data
              </p>
              <button
                onClick={handleExport}
                disabled={exporting}
                className="w-full flex items-center space-x-3 p-3 rounded-2xl bg-[#eaf7f0] text-[#1b733d] hover:bg-emerald-100 font-extrabold text-xs transition-all border border-emerald-200/80 shadow-xs"
              >
                <div className="w-9 h-9 rounded-full bg-[#1b733d] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Download className="w-4.5 h-4.5" />
                </div>
                <span className="text-sm">{exporting ? 'Mengunduh Excel...' : 'Export Semua Data Excel'}</span>
              </button>
            </div>

            {/* Pilihan Tahap Persiapan */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 mb-2">
                Pilih Tahap Persiapan
              </p>
              <div className="space-y-2">
                {Object.values(PHASE_CONFIG).map((config) => {
                  const isSelected = activePhase === config.id;
                  const prog = config.id === PHASES.PERNIKAHAN 
                    ? (stats?.checklistProgress ?? phaseProgress[config.id] ?? 0)
                    : (phaseProgress[config.id] ?? config.defaultProgress);

                  return (
                    <div
                      key={config.id}
                      onClick={() => handleSelectPhase(config.id)}
                      className={`rounded-2xl p-3 flex items-center justify-between cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#eaf7f0] border border-emerald-200/90 shadow-xs'
                          : 'bg-slate-50/80 hover:bg-slate-100 border border-slate-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[#1b733d] text-white shadow-xs'
                              : 'bg-slate-200/80 text-slate-500'
                          }`}
                        >
                          {getPhaseIcon(config.id, isSelected)}
                        </div>
                        <div className="min-w-0">
                          <h4 className={`text-sm font-extrabold leading-tight truncate ${
                            isSelected ? 'text-[#1b733d]' : 'text-slate-800'
                          }`}>
                            {config.title}
                          </h4>
                          <p className="text-xs font-semibold text-slate-500 mt-0.5 truncate">
                            {config.stepText} • {prog}%
                          </p>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-[#1b733d] text-white flex items-center justify-center shrink-0 ml-2 shadow-xs">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-emerald-100/60 space-y-3 shrink-0">
            <div className="bg-emerald-50/80 rounded-2xl p-3 border border-emerald-100/80 flex items-center space-x-3">
              <Heart className="w-4 h-4 text-[#267C46]" fill="#267C46" />
              <p className="text-xs text-emerald-800 font-bold">
                Seruna Wedding Planner
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-xs transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
