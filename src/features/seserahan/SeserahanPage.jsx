import { useState } from 'react';
import { Heart, Plus, Edit2, Trash2, ExternalLink, Tag, Gift, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { usePhase, PHASES } from '../../context/PhaseContext';
import { useSeserahan } from './hooks/useSeserahan';
import { normalizeSeserahanCategory } from './services/seserahanService';
import { formatCurrency } from '../../utils/formatters';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import SeserahanModal from './components/SeserahanModal';
import SuccessModal from '../../components/Common/SuccessModal';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';
import { notificationService } from '../notifications/services/notificationService';

import SearchInput from '../../components/Common/SearchInput';

export default function Seserahan() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const { activePhase } = usePhase();
  const { 
    items, 
    categories, 
    totals, 
    loading, 
    createSeserahan, 
    updateSeserahan, 
    deleteSeserahan 
  } = useSeserahan(user?.uid);

  const [modalOpen, setModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedPihakFilter, setSelectedPihakFilter] = useState('ALL'); // 'ALL' | 'WANITA' | 'PRIA'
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
      await deleteSeserahan(deletingItem.id);
      setDeletingItem(null);
    } catch (error) {
      console.error('Error deleting seserahan:', error);
    }
  };

  const handleSave = async (itemData) => {
    try {
      const isNew = !editingItem;
      if (editingItem) {
        await updateSeserahan(editingItem.id, itemData);
      } else {
        await createSeserahan(itemData);
      }
      setModalOpen(false);
      if (isNew) {
        setShowSuccessModal(true);
      }

      await notificationService.notifyActivity(user?.uid || 'default', {
        type: 'seserahan',
        title: editingItem ? 'Memperbarui Item Seserahan' : 'Menambahkan Item Seserahan',
        desc: `Item "${itemData.item}" berhasil disimpan.`,
        link: '/seserahan'
      });
    } catch (error) {
      console.error('Error saving seserahan:', error);
    }
  };

  const filteredItems = items
    .filter((item) => {
      // Filter Pihak (Semua / Cewe / Cowo)
      const itemPihak = item.pihak || 'WANITA';
      const matchesPihak = selectedPihakFilter === 'ALL' || itemPihak === selectedPihakFilter;
      if (!matchesPihak) return false;

      // Filter Category
      const itemCategory = normalizeSeserahanCategory(item.kategori);
      const targetCategory = normalizeSeserahanCategory(selectedCategory);
      const matchesCategory =
        selectedCategory === 'Semua' || itemCategory === targetCategory;
      if (!matchesCategory) return false;

      // Search Query
      const query = searchTerm.toLowerCase().trim();
      if (!query) return true;

      const itemMatch = item.item?.toLowerCase().includes(query);
      const brandMatch = item.brand?.toLowerCase().includes(query);
      const categoryMatch = item.kategori?.toLowerCase().includes(query);
      const pihakMatch = (itemPihak === 'PRIA' ? 'pria cowo cowok' : 'wanita cewe cewek').includes(query);

      return itemMatch || brandMatch || categoryMatch || pihakMatch;
    })
    .sort((a, b) => {
      if (!sortOrder) return 0;
      const priceA = Number(a.budget) > 0 ? Number(a.budget) : (Number(a.aktual) || 0);
      const priceB = Number(b.budget) > 0 ? Number(b.budget) : (Number(b.aktual) || 0);
      return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
    });

  if (loading) {
    return <LoadingSpinner />;
  }

  const pageTitle = activePhase === PHASES.LAMARAN 
    ? 'Seserahan & Hantaran Lamaran' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Kado & Bingkisan pasca Nikah' 
    : 'Seserahan & Hantaran Pernikahan';

  const pageSub = activePhase === PHASES.LAMARAN 
    ? 'Kelola barang seserahan & hantaran acara lamaran' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Kelola kado & ucapan bingkisan pernikahan' 
    : 'Kelola barang seserahan & status hantaran';

  const wanitaTotals = totals.byPihak?.WANITA || { totalBudget: 0, totalAktual: 0, totalItems: 0, completedCount: 0, progress: 0 };
  const priaTotals = totals.byPihak?.PRIA || { totalBudget: 0, totalAktual: 0, totalItems: 0, completedCount: 0, progress: 0 };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mr-2">
              <Heart className="w-5 h-5" fill="#2E8B57" />
            </div>
            {pageTitle}
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            {pageSub}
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

      {/* Summary Cards: Total Gabungan (Bersama) */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#2E8B57] rounded-3xl p-4 text-white shadow-floating">
          <p className="text-emerald-100 text-xs font-medium mb-1">Total Budget (Gabungan)</p>
          <p className="text-xl font-extrabold">{formatCurrency(totals.totalBudget, isHidden)}</p>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 text-slate-800">
          <p className="text-slate-400 text-xs font-medium mb-1">Total Aktual (Gabungan)</p>
          <p className="text-xl font-extrabold text-[#2E8B57]">{formatCurrency(totals.totalAktual, isHidden)}</p>
        </div>
      </div>

      {/* Rincian Seserahan Cewe vs Cowo */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black text-slate-800 uppercase tracking-wider">
            RINCIAN SESERAHAN PENGANTIN
          </p>
          <span className="text-[11px] font-semibold text-slate-400">Cewe vs Cowo</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          {/* Seserahan Pengantin Cewe */}
          <div 
            onClick={() => setSelectedPihakFilter(selectedPihakFilter === 'WANITA' ? 'ALL' : 'WANITA')}
            className={`border rounded-2xl p-3.5 flex items-center space-x-3 transition-all cursor-pointer ${
              selectedPihakFilter === 'WANITA'
                ? 'bg-rose-50/90 border-rose-300 ring-2 ring-rose-400/40 shadow-xs'
                : 'bg-[#fff5f6] border-rose-100/90 hover:border-rose-200'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#fbf5f5] shadow-xs border border-rose-100 flex items-center justify-center shrink-0">
              <img src="/icons/cewe_3d.png" alt="Pengantin Cewe" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-rose-600 truncate">
                  Seserahan Cewe
                </p>
                <span className="text-[10px] font-bold text-rose-500 bg-rose-100/80 px-2 py-0.5 rounded-full">
                  {wanitaTotals.totalItems} Item
                </span>
              </div>
              <p className="text-sm font-extrabold text-slate-800 truncate mt-0.5">
                {formatCurrency(wanitaTotals.totalAktual || wanitaTotals.totalBudget, isHidden)}
              </p>
              <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">
                Budget: {formatCurrency(wanitaTotals.totalBudget, isHidden)} • {wanitaTotals.completedCount} Siap
              </p>
            </div>
          </div>

          {/* Seserahan Pengantin Pria */}
          <div 
            onClick={() => setSelectedPihakFilter(selectedPihakFilter === 'PRIA' ? 'ALL' : 'PRIA')}
            className={`border rounded-2xl p-3.5 flex items-center space-x-3 transition-all cursor-pointer ${
              selectedPihakFilter === 'PRIA'
                ? 'bg-blue-50/90 border-blue-300 ring-2 ring-blue-400/40 shadow-xs'
                : 'bg-[#f4f8ff] border-blue-100/90 hover:border-blue-200'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#eef4fa] shadow-xs border border-blue-100 flex items-center justify-center shrink-0">
              <img src="/icons/pria_3d.png" alt="Pengantin Pria" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-blue-600 truncate">
                  Seserahan Cowo
                </p>
                <span className="text-[10px] font-bold text-blue-500 bg-blue-100/80 px-2 py-0.5 rounded-full">
                  {priaTotals.totalItems} Item
                </span>
              </div>
              <p className="text-sm font-extrabold text-slate-800 truncate mt-0.5">
                {formatCurrency(priaTotals.totalAktual || priaTotals.totalBudget, isHidden)}
              </p>
              <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">
                Budget: {formatCurrency(priaTotals.totalBudget, isHidden)} • {priaTotals.completedCount} Siap
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar (Gabungan) */}
      <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Total Item Siap ({totals.completedCount}/{totals.totalItems})</span>
          <span className="text-sm font-extrabold text-[#2E8B57]">{totals.progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full bg-[#2E8B57] rounded-full transition-all duration-300"
            style={{ width: `${totals.progress}%` }}
          />
        </div>
      </div>

      {/* Filter Tabs by Pengantin */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 custom-scrollbar">
        {[
          { id: 'ALL', label: `Semua (${totals.totalItems})`, icon: '/icons/semua_3d.png' },
          { id: 'WANITA', label: `Pengantin Cewe (${wanitaTotals.totalItems})`, icon: '/icons/cewe_3d.png' },
          { id: 'PRIA', label: `Pengantin Cowo (${priaTotals.totalItems})`, icon: '/icons/pria_3d.png' },
        ].map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setSelectedPihakFilter(pill.id)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold shrink-0 flex items-center space-x-2 transition-all border ${
              selectedPihakFilter === pill.id
                ? 'bg-emerald-50 text-[#16a34a] border-emerald-300 shadow-xs scale-[1.02]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <img src={pill.icon} alt={pill.label} className="w-5 h-5 rounded-md object-cover overflow-hidden" />
            <span>{pill.label}</span>
          </button>
        ))}
      </div>

      {/* Search Bar & Price Sort Toggle Button */}
      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <SearchInput
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClear={() => setSearchTerm('')}
            placeholder="Cari item seserahan, brand..."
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

      {/* Category Pills */}
      <div className="bg-white rounded-3xl p-3 shadow-card border border-emerald-100/60 overflow-x-auto no-scrollbar">
        <div className="flex space-x-2 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#2E8B57] text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-[#2E8B57]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm
                ? `Tidak ada item seserahan yang cocok dengan "${searchTerm}"`
                : 'Belum ada item seserahan'}
            </p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isPria = item.pihak === 'PRIA';
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 card-hover"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                      {/* Pihak Badge */}
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center space-x-1 border ${
                        isPria
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        <img 
                          src={isPria ? '/icons/pria_3d.png' : '/icons/cewe_3d.png'} 
                          alt="" 
                          className="w-3.5 h-3.5 object-cover rounded-full inline-block" 
                        />
                        <span>{isPria ? 'Pengantin Pria' : 'Pengantin Cewe'}</span>
                      </span>

                      {/* Kategori Badge */}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-[#2E8B57] border border-emerald-100">
                        {item.kategori}
                      </span>

                      {/* Status Badge */}
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        item.status === 'SUDAH'
                          ? 'bg-emerald-50 text-[#2E8B57] border border-emerald-100'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {item.status === 'SUDAH' ? 'Sudah Dibeli' : 'Proses'}
                      </span>
                    </div>

                    <h3 className="font-semibold text-slate-800 text-xs sm:text-sm mb-1">
                      {item.item}
                    </h3>

                    {item.brand && (
                      <p className="text-xs text-slate-500 mb-2 font-medium flex items-center">
                        <Tag className="w-3.5 h-3.5 mr-1 text-[#2E8B57] shrink-0" />
                        <span>{item.brand}</span>
                      </p>
                    )}

                    <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-2xl">
                      <div>
                        <p className="text-slate-400 text-[10px]">Budget</p>
                        <p className="font-bold text-slate-800">{formatCurrency(item.budget, isHidden)}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-[10px]">Aktual</p>
                        <p className="font-bold text-[#2E8B57]">{formatCurrency(item.aktual, isHidden)}</p>
                      </div>
                    </div>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-xs text-[#2E8B57] font-bold hover:underline mt-2"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1" />
                        Lihat Produk
                      </a>
                    )}
                  </div>

                  <div className="flex space-x-1 ml-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-[#2E8B57] hover:bg-emerald-50 rounded-xl transition-colors"
                      title="Edit Item"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(item)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                      title="Hapus Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modals */}
      {modalOpen && (
        <SeserahanModal
          item={editingItem}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      <SuccessModal
        isOpen={showSuccessModal}
        title="Seserahan berhasil ditambahkan!"
        description="Data seserahan telah tersimpan dalam daftar persiapan Anda."
        imageSrc="/seserahan_success_3d.png"
        statIcon={Gift}
        statLabel="Total Item Seserahan"
        statValue={`${items.length} Item`}
        onClose={() => setShowSuccessModal(false)}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingItem)}
        title="Hapus Item Seserahan?"
        itemType="item seserahan"
        itemName={deletingItem?.item || deletingItem?.itemName || ''}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingItem(null)}
      />
    </div>
  );
}
