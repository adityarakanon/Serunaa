import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Plus, Trash2, CheckCircle2, Clock, ArrowLeft, Save } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { formatCurrency } from '../../utils/formatters';
import { phaseItemService } from '../../services/phaseItemService';
import EmptyState from '../../components/Common/EmptyState';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

const TABLE_NAME = 'wishlist';
const STORAGE_KEY = 'seruna_wishlist_items';

export default function WishlistPage() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const [wishlist, setWishlist] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [formData, setFormData] = useState({
    item: '',
    estimasiHarga: '',
    prioritas: 'Tinggi',
    status: 'BELUM',
    catatan: '',
  });

  const userId = user?.uid ? `${user.uid}_after_wedding` : 'default_after_wedding';

  const loadData = useCallback(async () => {
    const data = await phaseItemService.getItems(TABLE_NAME, STORAGE_KEY, userId);
    setWishlist(data);
  }, [userId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.item.trim()) return;

    const payload = {
      item: formData.item.trim(),
      estimasiHarga: Number(formData.estimasiHarga) || 0,
      prioritas: formData.prioritas,
      status: formData.status,
      catatan: formData.catatan.trim(),
    };

    await phaseItemService.createItem(TABLE_NAME, STORAGE_KEY, userId, payload);
    await loadData();
    setFormData({ item: '', estimasiHarga: '', prioritas: 'Tinggi', status: 'BELUM', catatan: '' });
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!deletingItem) return;
    await phaseItemService.deleteItem(TABLE_NAME, STORAGE_KEY, deletingItem.id);
    await loadData();
    setDeletingItem(null);
  };

  const toggleStatus = async (item) => {
    const nextStatus = item.status === 'SUDAH' ? 'BELUM' : 'SUDAH';
    await phaseItemService.updateItem(TABLE_NAME, STORAGE_KEY, item.id, { status: nextStatus });
    await loadData();
  };

  return (
    <div className="space-y-5 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mr-2">
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
            </div>
            Wishlist Rumah Tangga
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Daftar perlengkapan, perabotan, & impian hunian bersama (Supabase Database)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-sm transition-all flex items-center space-x-1 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah</span>
        </button>
      </div>

      <div className="space-y-3">
        {wishlist.length === 0 ? (
          <EmptyState 
            message="Belum ada data wishlist rumah tangga (0%). Klik Tambah untuk memasukkan data!"
            actionText="Tambah Wishlist Rumah Tangga"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          wishlist.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-2.5">
              <div className="flex items-start justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => toggleStatus(item)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center space-x-1 mb-1.5 transition-all ${
                      item.status === 'SUDAH' ? 'bg-emerald-50 text-[#2E8B57]' : 'bg-amber-50 text-amber-600'
                    }`}
                  >
                    {item.status === 'SUDAH' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    <span>{item.status === 'SUDAH' ? 'TERBELI (Klik Ubah)' : 'IMPIAN (Klik Ubah)'}</span>
                  </button>
                  <h3 className="font-semibold text-slate-800 text-xs sm:text-sm">{item.item}</h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Prioritas: <span className="font-bold text-slate-800">{item.prioritas}</span></p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-semibold block">Estimasi</span>
                    <span className="text-sm font-extrabold text-[#2E8B57]">{formatCurrency(item.estimasiHarga, isHidden)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDeletingItem(item)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                    aria-label="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {item.catatan && (
                <div className="bg-slate-50 p-2.5 rounded-2xl text-xs text-slate-600 font-medium">
                  💡 {item.catatan}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Full Screen Page Drawer Tambah Wishlist */}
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
                  Tambah Wishlist Impian
                </h2>
                <p className="text-[11px] font-medium text-slate-400">
                  Perlengkapan & impian hunian masa depan
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleAdd} className="flex-1 overflow-y-auto w-full max-w-lg mx-auto p-4 sm:p-6 space-y-4 pb-36 custom-scrollbar">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Barang / Wishlist *</label>
              <input
                type="text"
                placeholder="Contoh: Kulkas 2 Pintu Side-by-Side"
                value={formData.item}
                onChange={(e) => setFormData({ ...formData, item: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Harga (Rp)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={formData.estimasiHarga}
                  onChange={(e) => setFormData({ ...formData, estimasiHarga: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Prioritas</label>
                <select
                  value={formData.prioritas}
                  onChange={(e) => setFormData({ ...formData, prioritas: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="Tinggi">Tinggi</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Rendah">Rendah</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Status Barang</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500"
              >
                <option value="BELUM">Impian (Belum Terbeli)</option>
                <option value="SUDAH">Sudah Terbeli</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Catatan</label>
              <textarea
                rows="3"
                placeholder="Catatan spesifikasi atau tempat beli"
                value={formData.catatan}
                onChange={(e) => setFormData({ ...formData, catatan: e.target.value })}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500"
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
                  className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1"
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
        isOpen={Boolean(deletingItem)}
        title="Hapus Wishlist?"
        itemType="wishlist"
        itemName={deletingItem?.item || ''}
        onConfirm={handleDelete}
        onClose={() => setDeletingItem(null)}
      />
    </div>
  );
}
