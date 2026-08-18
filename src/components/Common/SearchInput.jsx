import { Search, X } from 'lucide-react';

export default function SearchInput({ 
  value = '', 
  onChange, 
  onClear, 
  placeholder = 'Cari...', 
  className = '' 
}) {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: '' } });
    }
  };

  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="w-4.5 h-4.5 text-slate-400 absolute left-4 pointer-events-none stroke-[2]" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-white rounded-2xl border border-emerald-100/80 pl-11 pr-10 py-3.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]/30 focus:border-[#2E8B57] shadow-xs transition-all font-medium"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3.5 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Bersihkan pencarian"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
