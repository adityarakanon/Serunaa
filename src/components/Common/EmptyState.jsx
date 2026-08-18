import { ClipboardList } from 'lucide-react';

export default function EmptyState({ message, actionText, onAction }) {
  return (
    <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
      <div className="w-12 h-12 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mx-auto mb-3">
        <ClipboardList className="w-6 h-6" />
      </div>
      <p className="text-slate-500 font-medium text-xs mb-3">{message}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="bg-[#2E8B57] hover:bg-[#237346] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-sm transition-all"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}
