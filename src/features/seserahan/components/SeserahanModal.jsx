import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { usePrivacy } from '../../../context/PrivacyContext';
import { formatInputCurrency, parseInputCurrency } from '../../../utils/formatters';

export default function SeserahanModal({ item, onSave, onClose }) {
  const { isHidden } = usePrivacy();
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 230);
  };

  const [formData, setFormData] = useState({
    pihak: 'WANITA',
    kategori: 'ALAT SHOLAT',
    item: '',
    status: 'BELUM',
    budget: '',
    aktual: '',
    brand: '',
    link: ''
  });

  useEffect(() => {
    if (item) {
      setFormData({
        ...item,
        pihak: item.pihak || 'WANITA',
        budget: formatInputCurrency(item.budget),
        aktual: formatInputCurrency(item.aktual),
      });
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'budget' || name === 'aktual') {
      setFormData(prev => ({ ...prev, [name]: formatInputCurrency(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      pihak: formData.pihak || 'WANITA',
      budget: parseInputCurrency(formData.budget),
      aktual: parseInputCurrency(formData.aktual),
    });
  };

  const inputType = isHidden ? "password" : "text";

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
                {item ? 'Edit Seserahan' : 'Tambah Seserahan Baru'}
              </h2>
              <p className="text-[11px] font-medium text-slate-400">
                {item ? 'Ubah rincian seserahan' : 'Masukkan rincian item seserahan baru'}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form id="seserahanForm" onSubmit={handleSubmit} className="flex-1 overflow-y-auto w-full p-4 sm:p-6 space-y-4 pb-28 sm:pb-8 custom-scrollbar">
          {/* Seserahan Untuk (Pria / Cewe Only - No Bersama) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Seserahan Untuk *
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, pihak: 'WANITA' }))}
                className={`p-3 rounded-2xl border flex items-center space-x-2.5 transition-all text-left ${
                  formData.pihak === 'WANITA'
                    ? 'bg-rose-50/90 border-rose-300 text-rose-800 ring-2 ring-rose-400/40 shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="w-8 h-8 rounded-xl overflow-hidden bg-white shadow-xs border border-rose-100 flex items-center justify-center shrink-0">
                  <img src="/icons/cewe_3d.png" alt="Pengantin Cewe" className="w-full h-full object-cover scale-110" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold truncate">Pengantin Cewe</p>
                  <p className="text-[10px] text-slate-400 font-medium truncate">Seserahan CPW</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, pihak: 'PRIA' }))}
                className={`p-3 rounded-2xl border flex items-center space-x-2.5 transition-all text-left ${
                  formData.pihak === 'PRIA'
                    ? 'bg-blue-50/90 border-blue-300 text-blue-800 ring-2 ring-blue-400/40 shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="w-8 h-8 rounded-xl overflow-hidden bg-white shadow-xs border border-blue-100 flex items-center justify-center shrink-0">
                  <img src="/icons/pria_3d.png" alt="Pengantin Pria" className="w-full h-full object-cover scale-110" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold truncate">Pengantin Pria</p>
                  <p className="text-[10px] text-slate-400 font-medium truncate">Seserahan CPP</p>
                </div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Kategori
            </label>
            <select
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
            >
              <option value="ALAT SHOLAT">ALAT SHOLAT</option>
              <option value="TOILETRIES">TOILETRIES</option>
              <option value="MAKEUP">MAKEUP</option>
              <option value="SKINCARE">SKINCARE</option>
              <option value="PAKAIAN">PAKAIAN</option>
              <option value="AKSESORIS">AKSESORIS</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nama Item *
            </label>
            <input
              type="text"
              name="item"
              value={formData.item}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="Contoh: Sajadah Silk / Set Skincare"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Status Kesiapan
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
            >
              <option value="BELUM">BELUM DIBELI</option>
              <option value="SUDAH">SUDAH DIBELI / SIAP</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Budget (Rp)
              </label>
              <input
                type={inputType}
                inputMode="numeric"
                name="budget"
                value={formData.budget}
                onChange={(e) => setFormData(prev => ({ ...prev, budget: formatInputCurrency(e.target.value) }))}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Aktual (Rp)
              </label>
              <input
                type={inputType}
                inputMode="numeric"
                name="aktual"
                value={formData.aktual}
                onChange={(e) => setFormData(prev => ({ ...prev, aktual: formatInputCurrency(e.target.value) }))}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Brand / Merek
            </label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="Contoh: Royal Silk Istanbul"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Link Produk / Toko
            </label>
            <input
              type="url"
              name="link"
              value={formData.link}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="https://..."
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
              form="seserahanForm"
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
