import { useState, useEffect } from 'react';
import { X, FileText } from 'lucide-react';

export default function AdministrasiModal({ docItem, defaultCategory, onSave, onClose }) {
  const [formData, setFormData] = useState({
    category: defaultCategory || 'Wanita',
    syarat: '',
    isCompleted: false
  });

  useEffect(() => {
    if (docItem) {
      setFormData({
        category: docItem.category || 'Wanita',
        syarat: docItem.syarat || '',
        isCompleted: docItem.isCompleted || false
      });
    }
  }, [docItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.syarat.trim()) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-emerald-100 animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <h2 className="text-base font-bold text-slate-800 flex items-center">
            <FileText className="w-5 h-5 text-[#267C46] mr-2" />
            {docItem ? 'Edit Syarat KUA' : 'Tambah Syarat KUA'}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Kategori Pengantin *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, category: 'Wanita' })}
                className={`py-2.5 px-3 rounded-2xl font-bold text-xs border transition-all ${
                  formData.category === 'Wanita'
                    ? 'bg-[#267C46] text-white border-[#267C46] shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-[#267C46]'
                }`}
              >
                Pengantin Wanita
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, category: 'Pria' })}
                className={`py-2.5 px-3 rounded-2xl font-bold text-xs border transition-all ${
                  formData.category === 'Pria'
                    ? 'bg-[#267C46] text-white border-[#267C46] shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-[#267C46]'
                }`}
              >
                Pengantin Pria
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nama Syarat / Dokumen *
            </label>
            <textarea
              required
              rows="3"
              value={formData.syarat}
              onChange={(e) => setFormData({ ...formData, syarat: e.target.value })}
              placeholder="Contoh: N1 - Surat Keterangan Untuk Nikah"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#267C46]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Status Kelengkapan
            </label>
            <select
              value={formData.isCompleted ? 'SIAP' : 'BELUM'}
              onChange={(e) => setFormData({ ...formData, isCompleted: e.target.value === 'SIAP' })}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#267C46]"
            >
              <option value="SIAP">SIAP / LENGKAP</option>
              <option value="BELUM">BELUM / PROSES</option>
            </select>
          </div>

          <div className="flex space-x-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-full border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-full bg-[#267C46] hover:bg-[#1d6337] text-white font-bold text-xs shadow-sm transition-colors"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
