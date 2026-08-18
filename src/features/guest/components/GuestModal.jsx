import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Info, Save } from 'lucide-react';

export default function GuestModal({ guest, onSave, onClose }) {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 230);
  };

  const [formData, setFormData] = useState({
    namaLengkap: '',
    jumlahAnak: 1,
    relasi: 'CPW',
    statusRelasi: 'Teman',
    attendance: 'Belum Tahu'
  });

  useEffect(() => {
    if (guest) {
      setFormData({
        ...guest,
        jumlahAnak: guest.jumlahAnak !== undefined && guest.jumlahAnak !== null ? guest.jumlahAnak : 1
      });
    }
  }, [guest]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      jumlahAnak: parseInt(formData.jumlahAnak) || 1
    });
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
                {guest ? 'Edit Tamu' : 'Tambah Tamu Baru'}
              </h2>
              <p className="text-[11px] font-medium text-slate-400">
                {guest ? 'Ubah data tamu undangan' : 'Masukkan data tamu undangan baru'}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form id="guestForm" onSubmit={handleSubmit} className="flex-1 overflow-y-auto w-full p-4 sm:p-6 space-y-4 pb-28 sm:pb-8 custom-scrollbar">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap Tamu *</label>
            <input
              type="text"
              name="namaLengkap"
              value={formData.namaLengkap}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              placeholder="Contoh: Bpk. Ahmad & Keluarga"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Relasi Pengantin</label>
              <select
                name="relasi"
                value={formData.relasi}
                onChange={handleChange}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              >
                <option value="CPW">CPW (Pengantin Wanita)</option>
                <option value="CPP">CPP (Pengantin Pria)</option>
                <option value="Keduanya">Keduanya</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kategori / Status Relasi</label>
              <select
                name="statusRelasi"
                value={formData.statusRelasi}
                onChange={handleChange}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              >
                <option value="Keluarga Besar">Keluarga Besar</option>
                <option value="Sahabat SMA">Sahabat SMA</option>
                <option value="Rekan Kerja">Rekan Kerja</option>
                <option value="Tetangga">Tetangga</option>
                <option value="VVIP / Dosen">VVIP / Dosen</option>
                <option value="Teman Komunitas">Teman Komunitas</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Jumlah Orang</label>
              <input
                type="number"
                min="1"
                name="jumlahAnak"
                value={formData.jumlahAnak}
                onChange={handleChange}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Status Kehadiran</label>
              <select
                name="attendance"
                value={formData.attendance}
                onChange={handleChange}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-[#2E8B57] focus:outline-none"
              >
                <option value="Ya">Ya (Hadir)</option>
                <option value="Tidak">Tidak (Tidak Hadir)</option>
                <option value="Belum Tahu">Belum Tahu</option>
              </select>
            </div>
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
              form="guestForm"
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
