import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Gem, Plus, Trash2, CheckCircle2, Clock, ArrowLeft, Save } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { formatCurrency } from '../../utils/formatters';
import { phaseItemService } from '../../services/phaseItemService';
import SearchInput from '../../components/Common/SearchInput';
import EmptyState from '../../components/Common/EmptyState';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

const TABLE_NAME = 'cincin';
const STORAGE_KEY = 'seruna_cincin_items';

export default function CincinPage() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const [searchTerm, setSearchTerm] = useState('');
  const [rings, setRings] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingRing, setDeletingRing] = useState(null);
  const [formData, setFormData] = useState({
    nama: '',
    bahan: '',
    ukuran: '',
    harga: '',
    status: 'BELUM',
    toko: '',
    keterangan: '',
  });

  const userId = user?.uid ? `${user.uid}_lamaran` : 'default_lamaran';

  const loadData = useCallback(async () => {
    const data = await phaseItemService.getItems(TABLE_NAME, STORAGE_KEY, userId);
    setRings(data);
  }, [userId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalHarga = rings.reduce((acc, r) => acc + (Number(r.harga) || 0), 0);
  const sudahCount = rings.filter(r => r.status === 'SUDAH').length;

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.nama.trim()) return;

    const payload = {
      nama: formData.nama.trim(),
      bahan: formData.bahan.trim() || 'Emas / Metal',
      ukuran: formData.ukuran.trim() || '-',
      harga: Number(formData.harga) || 0,
      status: formData.status,
      toko: formData.toko.trim() || '-',
      keterangan: formData.keterangan.trim(),
    };

    await phaseItemService.createItem(TABLE_NAME, STORAGE_KEY, userId, payload);
    await loadData();
    setFormData({
      nama: '',
      bahan: '',
      ukuran: '',
      harga: '',
      status: 'BELUM',
      toko: '',
      keterangan: '',
    });
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!deletingRing) return;
    await phaseItemService.deleteItem(TABLE_NAME, STORAGE_KEY, deletingRing.id);
    await loadData();
    setDeletingRing(null);
  };

  const toggleRingStatus = async (ring) => {
    const nextStatus = ring.status === 'SUDAH' ? 'BELUM' : 'SUDAH';
    await phaseItemService.updateItem(TABLE_NAME, STORAGE_KEY, ring.id, { status: nextStatus });
    await loadData();
  };

  const filteredRings = rings.filter(r => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      (r.nama && r.nama.toLowerCase().includes(q)) ||
      (r.bahan && r.bahan.toLowerCase().includes(q)) ||
      (r.toko && r.toko.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-5 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mr-2">
              <Gem className="w-5 h-5" />
            </div>
            Cincin Lamaran & Tunangan
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Kelola rincian, ukuran, & budget cincin tunangan (Supabase Database)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="bg-[#2E8B57] hover:bg-[#237346] text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-sm transition-all flex items-center space-x-1 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#2E8B57] rounded-3xl p-4 text-white shadow-floating">
          <p className="text-emerald-100 text-xs font-medium mb-1">Total Estimasi Cincin</p>
          <p className="text-xl font-extrabold">{formatCurrency(totalHarga, isHidden)}</p>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 text-slate-800">
          <p className="text-slate-400 text-xs font-medium mb-1">Status Cincin</p>
          <p className="text-xl font-extrabold text-[#2E8B57]">{sudahCount}/{rings.length} Ready</p>
        </div>
      </div>

      {/* Search Bar */}
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm('')}
        placeholder="Cari nama cincin, bahan, toko..."
      />

      {/* Ring List */}
      <div className="space-y-3">
        {filteredRings.length === 0 ? (
          <EmptyState 
            message={searchTerm ? `Tidak ada cincin yang cocok dengan "${searchTerm}"` : "Belum ada data cincin lamaran (0%). Klik Tambah untuk memasukkan data!"}
            actionText="Tambah Cincin Lamaran"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          filteredRings.map((ring) => (
            <div
              key={ring.id}
              className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-2.5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => toggleRingStatus(ring)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center space-x-1 mb-1.5 transition-all ${
                      ring.status === 'SUDAH'
                        ? 'bg-emerald-50 text-[#2E8B57] border border-emerald-100'
                        : 'bg-amber-50 text-amber-600 border border-amber-100'
                    }`}
                  >
                    {ring.status === 'SUDAH' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    <span>{ring.status === 'SUDAH' ? 'SIAP / READY (Klik Ubah)' : 'BELUM (Klik Ubah)'}</span>
                  </button>
                  <h3 className="font-semibold text-slate-800 text-xs sm:text-sm">{ring.nama}</h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{ring.bahan} • Ukuran: <span className="font-bold text-slate-800">{ring.ukuran}</span></p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-semibold block">Harga</span>
                    <span className="text-sm font-extrabold text-[#2E8B57]">{formatCurrency(ring.harga, isHidden)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDeletingRing(ring)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                    aria-label="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {ring.keterangan && (
                <div className="bg-slate-50 p-2.5 rounded-2xl text-xs text-slate-600 font-medium border border-slate-100">
                  💡 {ring.keterangan} {ring.toko !== '-' ? `(${ring.toko})` : ''}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Full Screen Page Drawer Tambah Cincin */}
      {modalOpen && createPortal(
        <div className="fixed inset-0 w-screen h-[100dvh] bg-white z-[99999] flex flex-col overflow-hidden animate-slide-left">
          {/* Header */}
          <div className="w-full px-4 py-3.5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0 shadow-xs">
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shrink-0 active:scale-95"
                aria-label="Kembali"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
              </button>
              <div>
                <h2 className="text-base font-bold text-slate-800 leading-tight">
                  Tambah Cincin Lamaran
                </h2>
                <p className="text-[11px] font-medium text-slate-400">
                  Masukkan rincian & spesifikasi cincin tunangan
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleAdd} className="flex-1 overflow-y-auto w-full max-w-lg mx-auto p-4 sm:p-6 space-y-4 pb-36 custom-scrollbar">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Cincin *</label>
              <input
                type="text"
                placeholder="Contoh: Cincin Solitaire Diamond Wanita"
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bahan / Kadar</label>
                <input
                  type="text"
                  placeholder="Emas 18K / Palladium"
                  value={formData.bahan}
                  onChange={(e) => setFormData({ ...formData, bahan: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ukuran Cincin</label>
                <input
                  type="text"
                  placeholder="12 / 17"
                  value={formData.ukuran}
                  onChange={(e) => setFormData({ ...formData, ukuran: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Harga (Rp)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={formData.harga}
                  onChange={(e) => setFormData({ ...formData, harga: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Status Kesiapan</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                >
                  <option value="BELUM">Belum Ada</option>
                  <option value="SUDAH">Sudah Siap</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Toko / Brand</label>
              <input
                type="text"
                placeholder="Nama toko perhiasan"
                value={formData.toko}
                onChange={(e) => setFormData({ ...formData, toko: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Tambahan</label>
              <textarea
                rows="3"
                placeholder="Ukiran nama, tanggal resize, dll."
                value={formData.keterangan}
                onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
              />
            </div>

            {/* Floating Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 w-full bg-white border-t border-slate-200/80 z-30 shadow-2xl">
              <div className="max-w-lg mx-auto px-4 pt-3.5 pb-8 sm:pb-4 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-bold text-xs transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#2E8B57] hover:bg-[#237346] text-white rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan</span>
                </button>
              </div>
            </div>
          </form>
        </div>,
        document.body
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={Boolean(deletingRing)}
        title="Hapus Cincin Lamaran?"
        itemType="cincin lamaran"
        itemName={deletingRing?.nama || ''}
        onConfirm={handleDelete}
        onClose={() => setDeletingRing(null)}
      />
    </div>
  );
}
