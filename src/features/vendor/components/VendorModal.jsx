import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { usePrivacy } from '../../../context/PrivacyContext';
import { formatInputCurrency, parseInputCurrency } from '../../../utils/formatters';

export default function VendorModal({ vendor, onSave, onClose }) {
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
    kategori: 'Wedding Organizer',
    namaVendor: '',
    alamat: '',
    noHP: '',
    hargaPaket1: '',
    hargaPaket2: '',
    keterangan: '',
    isSelected: false
  });

  useEffect(() => {
    if (vendor) {
      setFormData({
        ...vendor,
        hargaPaket1: formatInputCurrency(vendor.hargaPaket1),
        hargaPaket2: formatInputCurrency(vendor.hargaPaket2),
      });
    }
  }, [vendor]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'hargaPaket1' || name === 'hargaPaket2') {
      setFormData(prev => ({ 
        ...prev, 
        [name]: formatInputCurrency(value) 
      }));
    } else {
      setFormData(prev => ({ 
        ...prev, 
        [name]: type === 'checkbox' ? checked : value 
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      hargaPaket1: parseInputCurrency(formData.hargaPaket1),
      hargaPaket2: parseInputCurrency(formData.hargaPaket2),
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
                {vendor ? 'Edit Vendor' : 'Tambah Vendor Baru'}
              </h2>
              <p className="text-[11px] font-medium text-slate-400">
                {vendor ? 'Ubah rincian vendor' : 'Masukkan rincian vendor baru'}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form id="vendorForm" onSubmit={handleSubmit} className="flex-1 overflow-y-auto w-full p-4 sm:p-6 space-y-4 pb-28 sm:pb-8 custom-scrollbar">
          {/* Kategori Vendor */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Kategori Vendor *
            </label>
            <select
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
            >
              <option value="Wedding Organizer">Wedding Organizer (WO)</option>
              <option value="Venue & Katering">Venue & Katering</option>
              <option value="Dekorasi & MUA">Dekorasi & MUA</option>
              <option value="Fotografi & Videografi">Fotografi & Videografi</option>
              <option value="Busana & Perhiasan">Busana & Perhiasan</option>
              <option value="Hiburan & Music">Hiburan & Music</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          {/* Nama Vendor */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nama Vendor *
            </label>
            <input 
              type="text" 
              name="namaVendor"
              value={formData.namaVendor} 
              onChange={handleChange}
              required 
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="Contoh: Sanggar Rias Ibu Dewi"
            />
          </div>

          {/* No HP / WA */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nomor WhatsApp / HP
            </label>
            <input 
              type="text" 
              name="noHP"
              value={formData.noHP} 
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="08123456789"
            />
          </div>

          {/* Alamat / Lokasi */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Alamat / Lokasi (Opsional)
            </label>
            <input 
              type="text" 
              name="alamat"
              value={formData.alamat} 
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="Jakarta Selatan"
            />
          </div>

          {/* Harga Paket 1 & 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Harga Paket A (Rp)
              </label>
              <input 
                type={inputType}
                inputMode="numeric"
                name="hargaPaket1"
                value={formData.hargaPaket1} 
                onChange={(e) => setFormData(prev => ({ ...prev, hargaPaket1: formatInputCurrency(e.target.value) }))}
                className="w-full h-11 box-border min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
                placeholder="15.000.000"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Harga Paket B (Rp)
              </label>
              <input 
                type={inputType}
                inputMode="numeric"
                name="hargaPaket2"
                value={formData.hargaPaket2} 
                onChange={(e) => setFormData(prev => ({ ...prev, hargaPaket2: formatInputCurrency(e.target.value) }))}
                className="w-full h-11 box-border min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
                placeholder="20.000.000"
              />
            </div>
          </div>

          {/* Keterangan */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Catatan / Detail Paket (Opsional)
            </label>
            <textarea 
              name="keterangan"
              value={formData.keterangan} 
              onChange={handleChange}
              rows="3"
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="Rincian item paket, cashback, bonus, dll..."
            />
          </div>

          {/* Checkbox Status Terpilih */}
          <div className="flex items-center space-x-2 pt-1">
            <input 
              type="checkbox" 
              id="isSelectedVendor"
              name="isSelected" 
              checked={formData.isSelected} 
              onChange={handleChange}
              className="w-4 h-4 text-[#2E8B57] rounded focus:ring-[#2E8B57] cursor-pointer" 
            />
            <label htmlFor="isSelectedVendor" className="text-xs font-bold text-slate-700 cursor-pointer">
              Tandai sebagai Vendor Terpilih
            </label>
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
              form="vendorForm"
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
