import { createContext, useContext, useState } from 'react';

const PrivacyContext = createContext();

export function PrivacyProvider({ children }) {
  const [isHidden, setIsHidden] = useState(() => {
    try {
      return localStorage.getItem('seruna_hide_financials') === 'true';
    } catch (e) {
      return false;
    }
  });

  const togglePrivacy = () => {
    setIsHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('seruna_hide_financials', String(next));
      } catch (e) {}
      return next;
    });
  };

  const formatMoney = (value) => {
    if (isHidden) {
      return 'Rp •••••••';
    }
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value || 0);
  };

  return (
    <PrivacyContext.Provider value={{ isHidden, togglePrivacy, formatMoney }}>
      {children}
    </PrivacyContext.Provider>
  );
}

export function usePrivacy() {
  const context = useContext(PrivacyContext);
  if (!context) {
    throw new Error('usePrivacy must be used within a PrivacyProvider');
  }
  return context;
}
