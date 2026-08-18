import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Wallet, Plus, Trash2, ArrowLeft, Save } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { formatCurrency } from '../../utils/formatters';
import { phaseItemService } from '../../services/phaseItemService';
import EmptyState from '../../components/Common/EmptyState';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

const TABLE_NAME = 'keuangan';
const STORAGE_KEY = 'seruna_keuangan_items';

export default function KeuanganPage() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const [plans, setPlans] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingPlan, setDeletingPlan] = useState(null);
  const [formData, setFormData] = useState({
    kategori: '',
    target: '',
    terkumpul: '',
    desc: '',
  });

  const userId = user?.uid ? `${user.uid}_after_wedding` : 'default_after_wedding';

  const loadData = useCallback(async () => {
    const data = await phaseItemService.getItems(TABLE_NAME, STORAGE_KEY, userId);
    setPlans(data);
  }, [userId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalTerkumpul = plans.reduce((acc, p) => acc + (Number(p.terkumpul) || 0), 0);
  const totalTarget = plans.reduce((acc, p) => acc + (Number(p.target) || 0), 0);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.kategori.trim()) return;

    const payload = {
      kategori: formData.kategori.trim(),
      target: Number(formData.target) || 0,
      terkumpul: Number(formData.terkumpul) || 0,
      desc: formData.desc.trim(),
    };

    await phaseItemService.createItem(TABLE_NAME, STORAGE_KEY, userId, payload);
    await loadData();
    setFormData({ kategori: '', target: '', terkumpul: '', desc: '' });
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
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mr-2">
              <Wallet className="w-5 h-5" />
            </div>
            Keuangan Rumah Tangga
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Perencanaan tabungan, dana darurat, & investasi masa depan (Supabase Database)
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

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#2E8B57] rounded-3xl p-4 text-white shadow-floating">
          <p className="text-emerald-100 text-xs font-medium mb-1">Total Tabungan</p>
          <p className="text-xl font-extrabold">{formatCurrency(totalTerkumpul, isHidden)}</p>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 text-slate-800">
          <p className="text-slate-400 text-xs font-medium mb-1">Target Total</p>
          <p className="text-xl font-extrabold text-[#2E8B57]">{formatCurrency(totalTarget, isHidden)}</p>
        </div>
      </div>

      <div className="space-y-3">
        {plans.length === 0 ? (
          <EmptyState 
            message="Belum ada perencanaan keuangan rumah tangga (0%). Klik Tambah untuk memasukkan data!"
            actionText="Tambah Perencanaan Keuangan"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          plans.map((item) => {
            const pct = item.target > 0 ? Math.round((item.terkumpul / item.target) * 100) : 0;
            return (
              <div key={item.id} className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-800 text-xs sm:text-sm">{item.kategori}</h3>
                    {item.desc && <p className="text-xs text-slate-500 font-medium mt-0.5">{item.desc}</p>}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-extrabold text-[#2E8B57] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                      {pct}% Terkumpul
                    </span>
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

                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="h-full bg-[#2E8B57] rounded-full transition-all duration-300" style={{ width: `${Math.min(100, pct)}%` }} />
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-slate-600 pt-1">
                  <span>Terkumpul: <strong className="text-[#2E8B57]">{formatCurrency(item.terkumpul, isHidden)}</strong></span>
                  <span>Target: <strong>{formatCurrency(item.target, isHidden)}</strong></span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Full Screen Page Drawer Tambah Keuangan */}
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
                  Tambah Perencanaan Keuangan
                </h2>
                <p className="text-[11px] font-medium text-slate-400">
                  Perencanaan tabungan & pos keuangan baru
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleAdd} className="flex-1 overflow-y-auto w-full max-w-lg mx-auto p-4 sm:p-6 space-y-4 pb-36 custom-scrollbar">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kategori / Pos Dana *</label>
              <input
                type="text"
                placeholder="Contoh: Dana Darurat Pasangan"
                value={formData.kategori}
                onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Target Dana (Rp) *</label>
              <input
                type="number"
                placeholder="50000000"
                value={formData.target}
                onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Dana Terkumpul Saat Ini (Rp)</label>
              <input
                type="number"
                placeholder="0"
                value={formData.terkumpul}
                onChange={(e) => setFormData({ ...formData, terkumpul: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Keterangan / Tujuan</label>
              <textarea
                rows="3"
                placeholder="Contoh: Target 6x pengeluaran bulanan"
                value={formData.desc}
                onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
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
        isOpen={Boolean(deletingPlan)}
        title="Hapus Perencanaan Keuangan?"
        itemType="perencanaan keuangan"
        itemName={deletingPlan?.kategori || ''}
        onConfirm={handleDelete}
        onClose={() => setDeletingPlan(null)}
      />
    </div>
  );
}
