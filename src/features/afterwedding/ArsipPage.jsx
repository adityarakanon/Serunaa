import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { FileText, Plus, Trash2, CheckCircle2, Clock, ArrowLeft, Save } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { phaseItemService } from '../../services/phaseItemService';
import EmptyState from '../../components/Common/EmptyState';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

const TABLE_NAME = 'arsip';
const STORAGE_KEY = 'seruna_arsip_items';

export default function ArsipPage() {
  const { user } = useAuth();
  const [docs, setDocs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingDoc, setDeletingDoc] = useState(null);
  const [formData, setFormData] = useState({
    nama: '',
    status: 'BELUM',
    kets: '',
  });

  const userId = user?.uid ? `${user.uid}_after_wedding` : 'default_after_wedding';

  const loadData = useCallback(async () => {
    const data = await phaseItemService.getItems(TABLE_NAME, STORAGE_KEY, userId);
    setDocs(data);
  }, [userId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!formData.nama.trim()) return;

    const payload = {
      nama: formData.nama.trim(),
      status: formData.status,
      kets: formData.kets.trim(),
    };

    await phaseItemService.createItem(TABLE_NAME, STORAGE_KEY, userId, payload);
    await loadData();
    setFormData({ nama: '', status: 'BELUM', kets: '' });
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!deletingDoc) return;
    await phaseItemService.deleteItem(TABLE_NAME, STORAGE_KEY, deletingDoc.id);
    await loadData();
    setDeletingDoc(null);
  };

  const toggleStatus = async (doc) => {
    const nextStatus = doc.status === 'SUDAH' ? 'PROSES' : doc.status === 'PROSES' ? 'BELUM' : 'SUDAH';
    await phaseItemService.updateItem(TABLE_NAME, STORAGE_KEY, doc.id, { status: nextStatus });
    await loadData();
  };

  return (
    <div className="space-y-5 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mr-2">
              <FileText className="w-5 h-5" />
            </div>
            Arsip Dokumen Pernikahan
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Checklist & penyimpanan dokumen legalitas pasca nikah (Supabase Database)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-sm transition-all flex items-center space-x-1 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah</span>
        </button>
      </div>

      <div className="space-y-3">
        {docs.length === 0 ? (
          <EmptyState 
            message="Belum ada data arsip dokumen pernikahan (0%). Klik Tambah untuk memasukkan data!"
            actionText="Tambah Arsip Dokumen"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          docs.map((doc) => (
            <div key={doc.id} className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 text-xs sm:text-sm">{doc.nama}</h3>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => toggleStatus(doc)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center space-x-1 transition-all ${
                      doc.status === 'SUDAH' ? 'bg-emerald-50 text-[#2E8B57]' : doc.status === 'PROSES' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                    }`}
                  >
                    {doc.status === 'SUDAH' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    <span>{doc.status} (Klik Ubah)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingDoc(doc)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                    aria-label="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {doc.kets && <p className="text-xs text-slate-500 font-medium">{doc.kets}</p>}
            </div>
          ))
        )}
      </div>

      {/* Full Screen Page Drawer Tambah Arsip */}
      {modalOpen && createPortal(
        <div className="fixed inset-0 w-screen h-[100dvh] bg-white z-[99999] flex flex-col overflow-hidden animate-slide-left">
          {/* Header */}
          <div className="w-full px-4 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between bg-white shrink-0 shadow-xs">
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
                  Tambah Arsip Dokumen
                </h2>
                <p className="text-[11px] font-medium text-slate-400">
                  Arsip & legalitas dokumen pernikahan
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleAdd} className="flex-1 overflow-y-auto w-full max-w-lg mx-auto p-4 sm:p-6 space-y-4 pb-36 custom-scrollbar">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Dokumen *</label>
              <input
                type="text"
                placeholder="Contoh: Buku Nikah Suami & Istri"
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Status Pengurusan</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full h-11 box-border min-w-0 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="BELUM">Belum</option>
                <option value="PROSES">Dalam Proses</option>
                <option value="SUDAH">Sudah Selesai</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Keterangan / Tempat Arsip</label>
              <textarea
                rows="3"
                placeholder="Contoh: Disimpan di brankas keluarga"
                value={formData.kets}
                onChange={(e) => setFormData({ ...formData, kets: e.target.value })}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1"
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
        isOpen={Boolean(deletingDoc)}
        title="Hapus Arsip Dokumen?"
        itemType="arsip dokumen"
        itemName={deletingDoc?.nama || ''}
        onConfirm={handleDelete}
        onClose={() => setDeletingDoc(null)}
      />
    </div>
  );
}
