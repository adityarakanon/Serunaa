import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const PhaseContext = createContext();

export const PHASES = {
  LAMARAN: 'lamaran',
  PERNIKAHAN: 'pernikahan',
  AFTER_WEDDING: 'after_wedding',
};

export const PHASE_CONFIG = {
  [PHASES.LAMARAN]: {
    id: PHASES.LAMARAN,
    title: 'Lamaran',
    stepNumber: 1,
    stepText: 'Tahap 1 dari 3',
    defaultProgress: 0,
    heroTitle: 'Persiapkan Lamaran Impian Anda',
    heroDesc: 'Kelola budget, daftar tamu keluarga, cincin, & vendor lamaran.',
    dateLabel: 'Tanggal Acara Lamaran',
    dateStorageKey: 'seruna_lamaran_date',
    defaultDate: '2026-12-20',
  },
  [PHASES.PERNIKAHAN]: {
    id: PHASES.PERNIKAHAN,
    title: 'Pernikahan',
    stepNumber: 2,
    stepText: 'Tahap 2 dari 3',
    defaultProgress: 0,
    heroTitle: 'Rencanakan Pernikahan Impian Anda Bersama',
    heroDesc: 'Kelola budget, daftar tamu, vendor, dan checklist secara mudah & teratur.',
    dateLabel: 'Tanggal Hari-H Pernikahan',
    dateStorageKey: 'seruna_wedding_date',
    defaultDate: '2027-07-24',
  },
  [PHASES.AFTER_WEDDING]: {
    id: PHASES.AFTER_WEDDING,
    title: 'After Wedding',
    stepNumber: 3,
    stepText: 'Tahap 3 dari 3',
    defaultProgress: 0,
    heroTitle: 'Bangun Kehidupan Bersama',
    heroDesc: 'Kelola keuangan rumah tangga, wishlist impian, arsip & honeymoon.',
    dateLabel: 'Tanggal Honeymoon / Liburan',
    dateStorageKey: 'seruna_honeymoon_date',
    defaultDate: '',
  },
};

export function calculateDaysUntil(dateStr) {
  if (!dateStr) return null;
  try {
    const target = new Date(dateStr);
    if (isNaN(target.getTime())) return null;
    const today = new Date();
    target.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  } catch (e) {
    return null;
  }
}

export function getPhaseDateForCurrentSession(phaseId) {
  try {
    const storedUser = localStorage.getItem('seruna_user');
    let userId = 'default';
    let userEmail = '';
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      userId = parsed?.uid || parsed?.id || 'default';
      userEmail = (parsed?.email || '').toLowerCase();
    }

    const key = PHASE_CONFIG[phaseId]?.dateStorageKey;
    if (key) {
      // 1. Try user-specific storage key
      const userSpecific = localStorage.getItem(`${key}_${userId}`);
      if (userSpecific) return userSpecific;

      // 2. Try global storage key
      const globalVal = localStorage.getItem(key);
      if (globalVal) return globalVal;
    }

    // 3. Fallback defaults for Shiva & Raka
    const isShivaRaka = !userEmail || userEmail.includes('shivaraka') || userEmail.includes('shiva') || userEmail.includes('raka') || userId.includes('shivaraka') || userId === 'default';
    if (isShivaRaka) {
      if (phaseId === PHASES.LAMARAN) return '2026-12-20';
      if (phaseId === PHASES.PERNIKAHAN) return '2027-07-24';
    }
  } catch (e) {}
  return '';
}

export function PhaseProvider({ children }) {
  const [activePhase, setActivePhase] = useState(() => {
    try {
      return localStorage.getItem('seruna_active_phase') || PHASES.PERNIKAHAN;
    } catch (e) {
      return PHASES.PERNIKAHAN;
    }
  });

  const [phaseProgress, setPhaseProgress] = useState({
    [PHASES.LAMARAN]: 0,
    [PHASES.PERNIKAHAN]: 0,
    [PHASES.AFTER_WEDDING]: 0,
  });

  const [phaseDates, setPhaseDates] = useState({
    [PHASES.LAMARAN]: getPhaseDateForCurrentSession(PHASES.LAMARAN),
    [PHASES.PERNIKAHAN]: getPhaseDateForCurrentSession(PHASES.PERNIKAHAN),
    [PHASES.AFTER_WEDDING]: getPhaseDateForCurrentSession(PHASES.AFTER_WEDDING),
  });

  const switchPhase = useCallback((phaseId, isUserAction = true) => {
    setActivePhase(phaseId);
    try {
      localStorage.setItem('seruna_active_phase', phaseId);
    } catch (e) {}
    if (isUserAction) {
      window.dispatchEvent(new CustomEvent('phaseSwitchedByUser', { detail: { phaseId } }));
    }
  }, []);

  const updateProgress = useCallback((phaseId, newProgress) => {
    setPhaseProgress(prev => ({
      ...prev,
      [phaseId]: newProgress,
    }));
  }, []);

  const updatePhaseDate = (phaseId, newDateStr) => {
    const config = PHASE_CONFIG[phaseId];
    if (!config) return;
    
    setPhaseDates(prev => ({
      ...prev,
      [phaseId]: newDateStr || '',
    }));
    
    if (newDateStr) {
      localStorage.setItem(config.dateStorageKey, newDateStr);
      try {
        const storedUser = localStorage.getItem('seruna_user');
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          const userId = parsed?.uid || parsed?.id || 'default';
          localStorage.setItem(`${config.dateStorageKey}_${userId}`, newDateStr);
        }
      } catch (e) {}
    } else {
      localStorage.removeItem(config.dateStorageKey);
      try {
        const storedUser = localStorage.getItem('seruna_user');
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          const userId = parsed?.uid || parsed?.id || 'default';
          localStorage.removeItem(`${config.dateStorageKey}_${userId}`);
        }
      } catch (e) {}
    }
    window.dispatchEvent(new Event('weddingDateUpdated'));
  };

  const resetPhaseDate = (phaseId) => {
    updatePhaseDate(phaseId, '');
  };

  // Sync date updates from Profile page, auth changes, or storage events
  useEffect(() => {
    const syncDates = () => {
      setPhaseDates({
        [PHASES.LAMARAN]: getPhaseDateForCurrentSession(PHASES.LAMARAN),
        [PHASES.PERNIKAHAN]: getPhaseDateForCurrentSession(PHASES.PERNIKAHAN),
        [PHASES.AFTER_WEDDING]: getPhaseDateForCurrentSession(PHASES.AFTER_WEDDING),
      });
    };

    syncDates();
    window.addEventListener('weddingDateUpdated', syncDates);
    window.addEventListener('storage', syncDates);
    window.addEventListener('userAuthChanged', syncDates);
    return () => {
      window.removeEventListener('weddingDateUpdated', syncDates);
      window.removeEventListener('storage', syncDates);
      window.removeEventListener('userAuthChanged', syncDates);
    };
  }, []);

  const currentPhaseConfig = PHASE_CONFIG[activePhase] || PHASE_CONFIG[PHASES.PERNIKAHAN];
  const currentProgress = phaseProgress[activePhase] ?? currentPhaseConfig.defaultProgress;
  const currentDate = phaseDates[activePhase] ?? currentPhaseConfig.defaultDate;
  const currentDaysUntil = calculateDaysUntil(currentDate);

  return (
    <PhaseContext.Provider
      value={{
        activePhase,
        setActivePhase: switchPhase,
        currentPhaseConfig,
        currentProgress,
        currentDate,
        currentDaysUntil,
        phaseProgress,
        phaseDates,
        updateProgress,
        updatePhaseDate,
        resetPhaseDate,
        calculateDaysUntil,
        PHASES,
        PHASE_CONFIG,
      }}
    >
      {children}
    </PhaseContext.Provider>
  );
}

export function usePhase() {
  const context = useContext(PhaseContext);
  if (!context) {
    throw new Error('usePhase must be used within a PhaseProvider');
  }
  return context;
}


