import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Plane, Plus, Trash2, MapPin, ArrowLeft, Save } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { formatCurrency } from '../../utils/formatters';
import { phaseItemService } from '../../services/phaseItemService';
import EmptyState from '../../components/Common/EmptyState';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

const TABLE_NAME = 'honeymoon';
const STORAGE_KEY = 'seruna_honeymoon_items';

export default function HoneymoonPage() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const [plans, setPlans] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingPlan, setDeletingPlan] = useState(null);
  const [formData, setFormData] = useState({
    destinasi: '',
    durasi: '',
    budget: '',
    highlights: '',
  });

  const userId = user?.uid ? `${user.uid}_after_wedding` : 'default_after_wedding';

  const loadData = useCallback(async () => {
    const data = await phaseItemService.getItems(TABLE_NAME, STORAGE_KEY, userId);
    setPlans(data);
  }, [userId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.destinasi.trim()) return;

    const payload = {
      destinasi: formData.destinasi.trim(),
      durasi: formData.durasi.trim() || '3 Hari 2 Malam',
      budget: Number(formData.budget) || 0,
      highlights: formData.highlights.trim(),
    };

    await phaseItemService.createItem(TABLE_NAME, STORAGE_KEY, userId, payload);
    await loadData();
    setFormData({ destinasi: '', durasi: '', budget: '', highlights: '' });
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!deletingPlan) return;
    await phaseItemService.deleteItem(TABLE_NAME, STORAGE_KEY, deletingPlan.id);
    await loadData();
    setDeletingPlan(null);
  };

  return (
    <div className="space-y-5 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mr-2">
              <Plane className="w-5 h-5" />
            </div>
            Perencanaan Honeymoon
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Destinasi impian, rincian budget & itinerary bulan madu (Supabase Database)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-sm transition-all flex items-center space-x-1 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah</span>
        </button>
      </div>

      <div className="space-y-3">
        {plans.length === 0 ? (
          <EmptyState 
            message="Belum ada data perencanaan honeymoon (0%). Klik Tambah untuk memasukkan data!"
            actionText="Tambah Rencana Honeymoon"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          plans.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-full inline-block mb-1">
                    {item.durasi}
                  </span>
                  <h3 className="font-semibold text-slate-800 text-xs sm:text-sm flex items-center">
                    <MapPin className="w-4 h-4 text-teal-600 mr-1 shrink-0" />
                    {item.destinasi}
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-semibold block">Budget</span>
                    <span className="text-sm font-extrabold text-[#2E8B57]">{formatCurrency(item.budget, isHidden)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDeletingPlan(item)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                    aria-label="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {item.highlights && (
                <div className="bg-slate-50 p-2.5 rounded-2xl text-xs text-slate-600 font-medium">
                  ✨ <strong>Highlights:</strong> {item.highlights}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Full Screen Page Drawer Tambah Honeymoon */}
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
                  Tambah Rencana Honeymoon
                </h2>
                <p className="text-[11px] font-medium text-slate-400">
                  Destinasi, durasi, & budget bulan madu
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleAdd} className="flex-1 overflow-y-auto w-full max-w-lg mx-auto p-4 sm:p-6 space-y-4 pb-36 custom-scrollbar">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Destinasi Honeymoon *</label>
              <input
                type="text"
                placeholder="Contoh: Bali (Ubud & Nusa Dua)"
                value={formData.destinasi}
                onChange={(e) => setFormData({ ...formData, destinasi: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Durasi Liburan</label>
                <input
                  type="text"
                  placeholder="5 Hari 4 Malam"
                  value={formData.durasi}
                  onChange={(e) => setFormData({ ...formData, durasi: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Budget (Rp)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Highlights / Activity</label>
              <textarea
                rows="3"
                placeholder="Private Pool Villa, Spa Pasangan, Dinner Romantis"
                value={formData.highlights}
                onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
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
                  className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1"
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
        isOpen={Boolean(deletingPlan)}
        title="Hapus Rencana Honeymoon?"
        itemType="rencana honeymoon"
        itemName={deletingPlan?.destinasi || ''}
        onConfirm={handleDelete}
        onClose={() => setDeletingPlan(null)}
      />
    </div>
  );
}
