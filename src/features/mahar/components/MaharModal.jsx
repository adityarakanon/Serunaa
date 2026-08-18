import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Save, CheckCircle2, Clock } from 'lucide-react';
import { usePrivacy } from '../../../context/PrivacyContext';
import { formatInputCurrency, parseInputCurrency } from '../../../utils/formatters';

export default function MaharModal({ item, onSave, onClose }) {
  const { isHidden } = usePrivacy();
  const [isClosing, setIsClosing] = useState(false);
  const [formData, setFormData] = useState({
    item: '',
    status: 'BELUM',
    harga: '',
    keterangan: ''
  });

  useEffect(() => {
    if (item) {
      setFormData({
        item: item.item || '',
        status: item.status || 'BELUM',
        harga: formatInputCurrency(item.harga),
        keterangan: item.keterangan || ''
      });
    }
  }, [item]);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 230);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.item.trim()) return;
    setIsClosing(true);
    setTimeout(() => {
      onSave({
        ...formData,
        harga: parseInputCurrency(formData.harga)
      });
    }, 230);
  };

  const inputType = isHidden ? "password" : "text";

  return createPortal(
    <div
      className={`fixed inset-0 w-screen h-[100dvh] bg-white md:bg-slate-900/50 md:backdrop-blur-sm z-[99999] flex flex-col md:items-center md:justify-center md:p-4 overflow-hidden ${
        isClosing ? 'animate-slide-right' : 'animate-slide-left'
      }`}
    >
      <div className="w-full h-full md:max-w-lg md:h-auto md:max-h-[90vh] md:rounded-3xl md:border md:border-emerald-100 md:shadow-2xl md:bg-white flex flex-col overflow-hidden relative">
        {/* Top Header with Back Arrow */}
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
              <h2 className="text-base font-bold text-slate-800 leading-tight">
                {item ? 'Edit Item Mahar' : 'Tambah Item Mahar'}
              </h2>
              <p className="text-[11px] font-medium text-slate-400">
                {item ? 'Ubah rincian item mahar' : 'Masukkan rincian item mahar baru'}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form id="maharForm" onSubmit={handleSubmit} className="flex-1 overflow-y-auto w-full p-4 sm:p-6 space-y-4 pb-28 sm:pb-8 custom-scrollbar">
          {/* Field 1: Nama Item Mahar */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Nama Item Mahar *
            </label>
            <input
              type="text"
              required
              value={formData.item}
              onChange={(e) => setFormData({ ...formData, item: e.target.value })}
              placeholder="Contoh: Emas 10gr / Cincin Platinum"
              className="w-full px-4 py-3 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
            />
          </div>

          {/* Field 2: Status Pemenuhan */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Status Pemenuhan
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'SUDAH' })}
                className={`py-3 px-4 rounded-xl font-bold text-xs border flex items-center justify-center space-x-2 transition-all active:scale-[0.98] ${
                  formData.status === 'SUDAH'
                    ? 'bg-[#2E8B57] text-white border-[#2E8B57] shadow-sm'
                    : 'bg-slate-50/80 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-[#2E8B57]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>SUDAH (Siap)</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'BELUM' })}
                className={`py-3 px-4 rounded-xl font-bold text-xs border flex items-center justify-center space-x-2 transition-all active:scale-[0.98] ${
                  formData.status === 'BELUM'
                    ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                    : 'bg-slate-50/80 text-slate-600 border-slate-200 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>BELUM</span>
              </button>
            </div>
          </div>

          {/* Field 3: Harga / Nominal */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Harga / Nominal (Rp)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                Rp
              </span>
              <input
                type={inputType}
                inputMode="numeric"
                value={formData.harga}
                onChange={(e) => setFormData({ ...formData, harga: formatInputCurrency(e.target.value) })}
                placeholder="30.000.000"
                className="w-full pl-10 pr-4 py-3 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Field 4: Keterangan / Notes */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Keterangan / Notes (Opsional)
            </label>
            <textarea
              rows="3"
              value={formData.keterangan}
              onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
              placeholder="Contoh: Logam Mulia Antam 10gr Certicard"
              className="w-full p-4 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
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
              form="maharForm"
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
