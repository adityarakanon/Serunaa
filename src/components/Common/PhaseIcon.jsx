import { Plane } from 'lucide-react';
import { PHASES } from '../../context/PhaseContext';

// Custom Cincin / Engagement Ring Icon
export function CincinIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="14" r="6" />
      <path d="M12 3l2.5 3.5h-5L12 3z" />
      <path d="M9.5 6.5h5" />
      <path d="M12 1v1" />
      <path d="M7 3l1 1" />
      <path d="M17 3l-1 1" />
    </svg>
  );
}

// Custom Classic Flower Bouquet Icon (Buket Bunga Pernikahan)
export function BouquetIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {/* Bouquet Cone Wrapping */}
      <path d="M6 10l4.5 11h3L18 10" />
      <path d="M6 10c0 0 3 2 6 2s6-2 6-2" />

      {/* Ribbon Bow & Tails */}
      <path d="M9 15h6" />
      <path d="M10.5 15l-2 4" />
      <path d="M13.5 15l2 4" />

      {/* Bouquet Flowers Cluster */}
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="7.5" cy="7" r="2.2" />
      <circle cx="16.5" cy="7" r="2.2" />
      <circle cx="9.5" cy="10" r="1.8" />
      <circle cx="14.5" cy="10" r="1.8" />

      {/* Inner Petal Dots */}
      <circle cx="12" cy="5" r="0.6" fill="currentColor" />
      <circle cx="7.5" cy="7" r="0.6" fill="currentColor" />
      <circle cx="16.5" cy="7" r="0.6" fill="currentColor" />
    </svg>
  );
}

// Official Lucide Clean Plane / Honeymoon Icon
export function PesawatIcon({ className = "w-5 h-5" }) {
  return <Plane className={className} />;
}

export default function PhaseIcon({ phaseId, className, isActive = false }) {
  const defaultClass = isActive ? "w-5 h-5 text-white" : "w-5 h-5 text-slate-500";
  const iconClass = className || defaultClass;

  if (phaseId === PHASES.LAMARAN || phaseId === 'lamaran') {
    return <CincinIcon className={iconClass} />;
  }
  if (phaseId === PHASES.PERNIKAHAN || phaseId === 'pernikahan') {
    return <BouquetIcon className={iconClass} />;
  }
  return <PesawatIcon className={iconClass} />;
}
