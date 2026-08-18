import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { usePhase } from '../../context/PhaseContext';
import PhaseIcon from './PhaseIcon';

export default function PhaseSelector() {
  const { activePhase, setActivePhase, phaseProgress, PHASES, PHASE_CONFIG } = usePhase();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getPhaseIcon = (phaseId, isActive) => {
    return <PhaseIcon phaseId={phaseId} isActive={isActive} />;
  };

  const currentConfig = PHASE_CONFIG[activePhase];
  const currentProg = phaseProgress[activePhase] ?? currentConfig.defaultProgress;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Selector Button Card - Matching Image Reference Exactly */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white border border-slate-200/90 hover:border-emerald-300 rounded-3xl p-2.5 sm:p-3 flex items-center space-x-3 shadow-xs hover:shadow-md transition-all text-left group min-w-[210px] sm:min-w-[230px]"
      >
        <div className="w-10 h-10 rounded-full bg-[#1b733d] flex items-center justify-center text-white shrink-0 shadow-sm">
          {getPhaseIcon(activePhase, true)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-extrabold text-[#1b733d] tracking-tight leading-snug truncate">
            {currentConfig.title}
          </h3>
          <p className="text-[11px] font-bold text-slate-400 truncate">
            {currentConfig.stepText} • {currentProg}%
          </p>
        </div>
        <ChevronDown className={`w-4 h-4 text-[#1b733d] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Floating Dropdown Card (Presisi Mockup Referensi Gambar) */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-3xl p-2.5 shadow-2xl border border-slate-100/90 z-50 space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-150">
          {Object.values(PHASE_CONFIG).map((config) => {
            const isSelected = activePhase === config.id;
            const prog = phaseProgress[config.id] ?? config.defaultProgress;

            return (
              <div
                key={config.id}
                onClick={() => {
                  setActivePhase(config.id);
                  setIsOpen(false);
                }}
                className={`rounded-2xl p-3 flex items-center justify-between cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#eaf7f0] border border-emerald-200/80 shadow-xs'
                    : 'bg-white hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#1b733d] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-500'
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
      )}
    </div>
  );
}
