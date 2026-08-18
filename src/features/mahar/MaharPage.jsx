import { useState } from 'react';
import { Award, Plus, Edit2, Trash2, CheckCircle2, Clock, FileText, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { useMahar } from './hooks/useMahar';
import { formatCurrency } from '../../utils/formatters';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import MaharModal from './components/MaharModal';
import SuccessModal from '../../components/Common/SuccessModal';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';
import { notificationService } from '../notifications/services/notificationService';

import SearchInput from '../../components/Common/SearchInput';

export default function Mahar() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const { 
    items, 
    totals, 
    loading, 
    createMahar, 
    updateMahar, 
    deleteMahar 
  } = useMahar(user?.uid);

  const [modalOpen, setModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState(null); // 'asc' | 'desc' | null

  const handleAdd = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDeleteClick = (item) => {
    setDeletingItem(item);
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    try {
      await deleteMahar(deletingItem.id);
      setDeletingItem(null);
    } catch (error) {
      console.error('Error deleting mahar item:', error);
    }
  };

  const handleSave = async (itemData) => {
    try {
      const isNew = !editingItem;
      if (editingItem) {
        await updateMahar(editingItem.id, itemData);
      } else {
        await createMahar(itemData);
      }
      setModalOpen(false);
      if (isNew) {
        setShowSuccessModal(true);
      }
      notificationService.notifyActivity(user?.id || 'default', {
        category: 'Aktivitas',
        title: isNew ? 'Menambahkan Item Mahar' : 'Memperbarui Item Mahar',
        desc: `Item mahar "${itemData.item}" berhasil disimpan.`,
        link: '/mahar'
      });
    } catch (error) {
      console.error('Error saving mahar item:', error);
    }
  };

  const filteredItems = items
    .filter((item) => {
      const query = searchTerm.toLowerCase().trim();
      if (!query) return true;

      const itemMatch = item.item?.toLowerCase().includes(query);
      const ketMatch = item.keterangan?.toLowerCase().includes(query);
      const statusMatch = item.status?.toLowerCase().includes(query);

      return itemMatch || ketMatch || statusMatch;
    })
    .sort((a, b) => {
      if (!sortOrder) return 0;
      const priceA = Number(a.harga) || 0;
      const priceB = Number(b.harga) || 0;
      return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
    });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mr-2">
              <Award className="w-5 h-5" />
            </div>
            List Mahar Pernikahan
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Rincian & status mahar pernikahan Anda
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="bg-[#2E8B57] hover:bg-[#237346] text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-sm transition-all flex items-center space-x-1"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah</span>
        </button>
      </div>

      {/* Hero Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#2E8B57] rounded-3xl p-4 text-white shadow-floating">
          <p className="text-emerald-100 text-xs font-medium mb-1">Total Mahar</p>
          <p className="text-xl font-extrabold">{formatCurrency(totals.totalHarga, isHidden)}</p>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 text-slate-800">
          <p className="text-slate-400 text-xs font-medium mb-1">Status Kesiapan</p>
          <p className="text-xl font-extrabold text-[#2E8B57]">{totals.progress}%</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Mahar Siap ({totals.sudahCount}/{totals.totalItems})
          </span>
          <span className="text-sm font-extrabold text-[#2E8B57]">{totals.progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full bg-[#2E8B57] rounded-full transition-all duration-300"
            style={{ width: `${totals.progress}%` }}
          />
        </div>
      </div>

      {/* Search Bar & Single Price Sort Toggle Button */}
      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <SearchInput
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClear={() => setSearchTerm('')}
            placeholder="Cari item mahar, keterangan..."
          />
        </div>
        <button
          type="button"
          onClick={() => {
            if (sortOrder === null) setSortOrder('asc');
            else if (sortOrder === 'asc') setSortOrder('desc');
            else setSortOrder(null);
          }}
          className={`p-3 rounded-2xl transition-all flex items-center justify-center shrink-0 border ${
            sortOrder
              ? 'bg-[#2E8B57] text-white border-[#2E8B57] shadow-sm'
              : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-slate-700 shadow-sm'
          }`}
          title={
            sortOrder === 'asc'
              ? 'Harga Termurah (Klik untuk Termahal)'
              : sortOrder === 'desc'
              ? 'Harga Termahal (Klik untuk Reset)'
              : 'Urutkan Harga (Termurah / Termahal)'
          }
          aria-label="Filter Urutan Harga"
        >
          {sortOrder === 'desc' ? (
            <ArrowDown className="w-4.5 h-4.5" />
          ) : sortOrder === 'asc' ? (
            <ArrowUp className="w-4.5 h-4.5" />
          ) : (
            <ArrowUpDown className="w-4.5 h-4.5 text-slate-400" />
          )}
        </button>
      </div>

      {/* Item List Table / Cards */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm
                ? `Tidak ada mahar yang cocok dengan "${searchTerm}"`
                : 'Belum ada rincian mahar'}
            </p>
          </div>
        ) : (
          filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 card-hover"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1.5">
                    <span className="text-[11px] font-bold text-slate-400">
                      #{index + 1}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center space-x-1 ${
                      item.status === 'SUDAH'
                        ? 'bg-emerald-50 text-[#2E8B57] border border-emerald-100'
                        : 'bg-amber-50 text-amber-600 border border-amber-100'
                    }`}>
                      {item.status === 'SUDAH' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          <span>SUDAH (SIAP)</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3" />
                          <span>BELUM</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-800 text-sm mb-1">
                    {item.item}
                  </h3>

                  <div className="bg-slate-50 p-2.5 rounded-2xl inline-block mt-1">
                    <p className="text-slate-400 text-[10px] font-medium">Harga / Estimasi</p>
                    <p className="font-extrabold text-slate-900 text-sm">
                      {formatCurrency(item.harga, isHidden)}
                    </p>
                  </div>

                  {item.keterangan && (
                    <p className="text-xs text-slate-500 mt-2 font-medium flex items-center">
                      <FileText className="w-3.5 h-3.5 mr-1 text-[#2E8B57] shrink-0" />
                      <span>{item.keterangan}</span>
                    </p>
                  )}
                </div>

                <div className="flex space-x-1 ml-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-2 text-[#2E8B57] hover:bg-emerald-50 rounded-xl transition-colors"
                    aria-label="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteClick(item)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      {modalOpen && (
        <MaharModal
          item={editingItem}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      <SuccessModal
        isOpen={showSuccessModal}
        title="Mahar berhasil ditambahkan!"
        description="Detail mahar telah tersimpan dalam rencana pernikahan Anda."
        imageSrc="/mahar_success_3d.png"
        statIcon={Award}
        statLabel="Total Mahar"
        statValue={isHidden ? '••••••••' : formatCurrency(totals.totalEstimated || 0)}
        onClose={() => setShowSuccessModal(false)}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingItem)}
        title="Hapus Item Mahar?"
        itemType="item mahar"
        itemName={deletingItem?.item || deletingItem?.itemName || ''}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingItem(null)}
      />
    </div>
  );
}
