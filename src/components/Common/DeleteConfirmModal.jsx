import { AlertTriangle, Trash2 } from 'lucide-react';

export default function DeleteConfirmModal({ 
  isOpen, 
  title = 'Hapus Data?', 
  itemType = '',
  itemName = '', 
  onConfirm, 
  onClose 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-[340px] p-6 shadow-2xl border border-rose-100/60 text-center animate-scale-up space-y-5">
        
        {/* Top Trash Icon with Red Warning Badge */}
        <div className="relative w-16 h-16 rounded-full bg-rose-50/90 border border-rose-100 text-rose-500 flex items-center justify-center mx-auto">
          <Trash2 className="w-7 h-7 text-rose-500 stroke-[2]" />
          <div className="absolute -bottom-0.5 -right-0.5 bg-rose-500 text-white rounded-full p-1 shadow-sm">
            <AlertTriangle className="w-3.5 h-3.5 fill-rose-500 text-white stroke-[2.5]" />
          </div>
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
            {title}
          </h2>
          <p className="text-xs text-slate-500 font-medium leading-relaxed px-1">
            Apakah Anda yakin ingin menghapus {itemType ? itemType + ' ' : ''}
            {itemName ? (
              <span className="font-bold text-rose-500">"{itemName}"</span>
            ) : 'data ini'}?
          </p>
          <p className="text-[11px] text-slate-400 font-medium pt-0.5">
            Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex space-x-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-2xl transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-3.5 px-4 bg-[#e11d48] hover:bg-rose-700 text-white font-bold text-xs rounded-2xl shadow-sm hover:shadow transition-all flex items-center justify-center space-x-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Ya, Hapus</span>
          </button>
        </div>

      </div>
    </div>
  );
}
