import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles, Plus, Trash2, Calendar, ArrowLeft, Save } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { phaseItemService } from '../../services/phaseItemService';
import EmptyState from '../../components/Common/EmptyState';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

const TABLE_NAME = 'anniversary';
const STORAGE_KEY = 'seruna_anniversary_items';

export default function AnniversaryPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingEvent, setDeletingEvent] = useState(null);
  const [formData, setFormData] = useState({
    judul: '',
    tanggal: '',
    kategori: 'Milestone',
    desc: '',
  });

  const userId = user?.uid ? `${user.uid}_after_wedding` : 'default_after_wedding';

  const loadData = useCallback(async () => {
    const data = await phaseItemService.getItems(TABLE_NAME, STORAGE_KEY, userId);
    setEvents(data);
  }, [userId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.judul.trim()) return;

    const payload = {
      judul: formData.judul.trim(),
      tanggal: formData.tanggal || new Date().toISOString().split('T')[0],
      kategori: formData.kategori,
      desc: formData.desc.trim(),
    };

    await phaseItemService.createItem(TABLE_NAME, STORAGE_KEY, userId, payload);
    await loadData();
    setFormData({ judul: '', tanggal: '', kategori: 'Milestone', desc: '' });
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!deletingEvent) return;
    await phaseItemService.deleteItem(TABLE_NAME, STORAGE_KEY, deletingEvent.id);
    await loadData();
    setDeletingEvent(null);
  };

  const formatDateDisplay = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="space-y-5 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center mr-2">
              <Sparkles className="w-5 h-5" />
            </div>
            Anniversary & Milestone
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Pengingat momen bersejarah & tanggal penting hubungan (Supabase Database)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-sm transition-all flex items-center space-x-1 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah</span>
        </button>
      </div>

      <div className="space-y-3">
        {events.length === 0 ? (
          <EmptyState 
            message="Belum ada data anniversary & milestone (0%). Klik Tambah untuk memasukkan data!"
            actionText="Tambah Anniversary / Milestone"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          events.map((evt) => (
            <div key={evt.id} className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <span className="bg-pink-50 text-pink-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-block mb-1">
                    {evt.kategori}
                  </span>
                  <h3 className="font-semibold text-slate-800 text-xs sm:text-sm">{evt.judul}</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 flex items-center">
                    <Calendar className="w-3.5 h-3.5 text-pink-500 mr-1" />
                    <span>{formatDateDisplay(evt.tanggal)}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setDeletingEvent(evt)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                    aria-label="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {evt.desc && <p className="text-xs text-slate-500 font-medium">{evt.desc}</p>}
            </div>
          ))
        )}
      </div>

      {/* Full Screen Page Drawer Tambah Anniversary */}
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
                  Tambah Anniversary / Milestone
                </h2>
                <p className="text-[11px] font-medium text-slate-400">
                  Pengingat tanggal & momen spesial hubungan
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleAdd} className="flex-1 overflow-y-auto w-full max-w-lg mx-auto p-4 sm:p-6 space-y-4 pb-36 custom-scrollbar">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Judul Momen *</label>
              <input
                type="text"
                placeholder="Contoh: Anniversary Pernikahan ke-1"
                value={formData.judul}
                onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tanggal *</label>
                <div className="relative flex items-center min-w-0 w-full">
                  <div className="absolute left-3 pointer-events-none text-slate-400 z-10">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="date"
                    value={formData.tanggal}
                    onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                    className="w-full h-11 min-h-[46px] box-border min-w-0 max-w-full pl-8 pr-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-pink-500 text-slate-800"
                    required
                  />
                  {!formData.tanggal && (
                    <span className="absolute left-8 pointer-events-none text-[11px] font-medium text-slate-400 z-10">
                      dd/mm/yyyy
                    </span>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                <select
                  value={formData.kategori}
                  onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                  className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-[#2E8B57] focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="Milestone">Milestone</option>
                  <option value="Momen Manis">Momen Manis</option>
                  <option value="Ulang Tahun">Ulang Tahun</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Rencana / Catatan</label>
              <textarea
                rows="3"
                placeholder="Contoh: Staycation & dinner romantis"
                value={formData.desc}
                onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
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
                  className="flex-1 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1"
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
        isOpen={Boolean(deletingEvent)}
        title="Hapus Momen Anniversary?"
        itemType="momen anniversary"
        itemName={deletingEvent?.judul || ''}
        onConfirm={handleDelete}
        onClose={() => setDeletingEvent(null)}
      />
    </div>
  );
}
