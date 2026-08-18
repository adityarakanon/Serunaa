import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Save } from 'lucide-react';

export default function ChecklistModal({ item, defaultPeriod, periods, onSave, onClose }) {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 230);
  };

  const [formData, setFormData] = useState({
    period: defaultPeriod || 'H-6 Bulan',
    task: ''
  });

  useEffect(() => {
    if (item) {
      setFormData({
        period: item.period || defaultPeriod || 'H-6 Bulan',
        task: item.task || ''
      });
    }
  }, [item, defaultPeriod]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.task.trim()) return;
    onSave(formData);
  };

  return createPortal(
    <div className={`fixed inset-0 w-screen h-[100dvh] bg-white md:bg-slate-900/50 md:backdrop-blur-sm z-[99999] flex flex-col md:items-center md:justify-center md:p-4 overflow-hidden ${isClosing ? 'animate-slide-right' : 'animate-slide-left'}`}>
      <div className="w-full h-full md:max-w-lg md:h-auto md:max-h-[90vh] md:rounded-3xl md:border md:border-emerald-100 md:shadow-2xl md:bg-white flex flex-col overflow-hidden relative">
        {/* Header */}
        <div className="w-full px-4 py-3.5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0 shadow-xs z-10">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleClose}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shrink-0 active:scale-95"
              aria-label="Kembali"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
            <div>
              <h2 className="text-base font-bold text-[#111827] leading-tight">
                {item ? 'Edit Tugas Checklist' : 'Tambah Tugas Checklist Baru'}
              </h2>
              <p className="text-[11px] font-medium text-slate-400">
                {item ? 'Ubah deskripsi tugas' : 'Masukkan rincian tugas baru'}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form id="checklistForm" onSubmit={handleSubmit} className="flex-1 overflow-y-auto w-full p-4 sm:p-6 space-y-4 pb-28 sm:pb-8 custom-scrollbar">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Periode Waktu
            </label>
            <select
              value={formData.period}
              onChange={(e) => setFormData({ ...formData, period: e.target.value })}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
            >
              {(periods || ['H-12 Bulan', 'H-9 Bulan', 'H-6 Bulan', 'H-3 Bulan', 'H-1 Bulan', 'H-1 Minggu', 'Hari H']).map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Deskripsi Tugas / Kegiatan *
            </label>
            <textarea
              rows="4"
              required
              value={formData.task}
              onChange={(e) => setFormData({ ...formData, task: e.target.value })}
              placeholder="Contoh: Booking venue pernikahan, survey catering, dll."
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
            />
          </div>
        </form>

        {/* Clean Fixed Action Bar (Batal & Simpan) */}
        <div className="w-full bg-white border-t border-slate-100 p-3.5 sm:p-4 shrink-0 shadow-lg z-20">
          <div className="max-w-lg mx-auto flex items-center space-x-3 w-full">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 rounded-full font-bold text-xs transition-all text-center"
            >
              Batal
            </button>
            <button
              type="submit"
              form="checklistForm"
              className="flex-1 py-3 px-4 bg-[#2E8B57] hover:bg-[#237346] active:scale-95 text-white rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Simpan</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
