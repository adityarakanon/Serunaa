import { useState } from 'react';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  FileText, 
  ChevronRight, 
  ArrowUp, 
  ArrowDown, 
  ArrowUpDown 
} from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { usePhase, PHASES } from '../../context/PhaseContext';
import { useBudgets } from './hooks/useBudgets';
import { formatCurrency } from '../../utils/formatters';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import EmptyState from '../../components/Common/EmptyState';
import BudgetModal from './components/BudgetModal';
import SuccessModal from '../../components/Common/SuccessModal';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';
import { notificationService } from '../notifications/services/notificationService';
import SearchInput from '../../components/Common/SearchInput';

export default function Budget() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const { activePhase } = usePhase();
  const { 
    budgets, 
    totals, 
    loading, 
    createBudget, 
    updateBudget, 
    deleteBudget 
  } = useBudgets(user?.uid || user?.id);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPayerFilter, setSelectedPayerFilter] = useState('ALL'); // 'ALL' | 'PRIA' | 'WANITA' | 'BERSAMA'
  const [sortOrder, setSortOrder] = useState(null); // 'asc' | 'desc' | null
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deletingBudget, setDeletingBudget] = useState(null);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const filteredBudgets = budgets
    .filter(b => {
      if (selectedPayerFilter !== 'ALL') {
        const itemPayer = b.paidBy || 'BERSAMA';
        if (itemPayer !== selectedPayerFilter) return false;
      }
      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      const nameMatch = b.itemName && b.itemName.toLowerCase().includes(q);
      const statusMatch = b.status && b.status.toLowerCase().includes(q);
      const remarksMatch = b.remarks && b.remarks.toLowerCase().includes(q);
      const numberMatch = b.itemNumber && String(b.itemNumber).includes(q);
      const payerMatch = (b.paidBy === 'PRIA' ? 'pria cowo' : b.paidBy === 'WANITA' ? 'wanita cewe' : 'bersama').includes(q);
      return nameMatch || statusMatch || remarksMatch || numberMatch || payerMatch;
    })
    .sort((a, b) => {
      if (!sortOrder) return 0;
      const priceA = Number(a.estimasiBudget) || 0;
      const priceB = Number(b.estimasiBudget) || 0;
      return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
    });

  const handleAdd = () => {
    const nextItemNumber = budgets.length > 0
      ? Math.max(...budgets.map(b => parseInt(b.itemNumber, 10) || 0)) + 1
      : 1;
    setEditingBudget({ itemNumber: nextItemNumber });
    setModalOpen(true);
  };

  const handleEdit = (budget) => {
    setEditingBudget(budget);
    setModalOpen(true);
  };

  const handleDeleteClick = (budget) => {
    setDeletingBudget(budget);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deletingBudget) {
      await deleteBudget(deletingBudget.id);
      
      await notificationService.notifyActivity(user?.id || user?.uid || 'default', {
        category: 'Aktivitas',
        title: 'Menghapus Item Budget',
        desc: `Item budget "${deletingBudget.itemName}" berhasil dihapus.`,
        link: '/budget'
      });

      setDeleteConfirmOpen(false);
      setDeletingBudget(null);
      setSuccessData({
        title: 'Item budget berhasil dihapus',
        desc: `Item "${deletingBudget.itemName}" telah dihapus dari daftar.`,
        link: '/budget'
      });
      setSuccessModalOpen(true);
    }
  };

  const handleSave = async (formData) => {
    try {
      const isEditMode = Boolean(editingBudget && editingBudget.id);
      if (isEditMode) {
        await updateBudget(editingBudget.id, formData);
      } else {
        await createBudget(formData);
      }
      setModalOpen(false);
      setSuccessData({
        title: isEditMode ? 'Memperbarui Item Budget' : 'Menambahkan Item Budget',
        desc: `Item budget "${formData.itemName}" berhasil disimpan.`,
        link: '/budget'
      });
      setSuccessModalOpen(true);

      await notificationService.notifyActivity(user?.id || user?.uid || 'default', {
        category: 'Aktivitas',
        title: isEditMode ? 'Memperbarui Item Budget' : 'Menambahkan Item Budget',
        desc: `Item budget "${formData.itemName}" berhasil disimpan.`,
        link: '/budget'
      });
    } catch (error) {
      console.error('Error saving budget:', error);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Memuat data anggaran..." />;
  }

  const pageTitle = activePhase === PHASES.LAMARAN 
    ? 'Anggaran Acara Lamaran' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Anggaran Keuangan Rumah Tangga' 
    : 'Anggaran Pernikahan';

  const pageSub = activePhase === PHASES.LAMARAN 
    ? 'Kelola & pantau budget acara lamaran kamu' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Kelola & pantau anggaran rumah tangga kamu' 
    : 'Kelola & pantau budget pernikahan kamu';

  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-20">
      {/* Header with Title & Top-Right + Tambah Button */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            {pageTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">
            {pageSub}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center space-x-1.5 px-4 sm:px-5 py-2.5 bg-[#267C46] hover:bg-[#1f6639] text-white text-xs sm:text-sm font-bold rounded-full shadow-xs transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Tambah</span>
        </button>
      </div>

      {/* 2x2 Overview Cards Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {/* Total Estimasi */}
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#267C46] flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">TOTAL ESTIMASI</p>
            <p className="text-xs sm:text-base font-extrabold text-slate-800 truncate mt-0.5">
              {formatCurrency(totals.totalEstimasi, isHidden)}
            </p>
          </div>
        </div>

        {/* Total Terpakai */}
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#267C46] flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">TOTAL TERPAKAI</p>
            <p className="text-xs sm:text-base font-extrabold text-[#267C46] truncate mt-0.5">
              {formatCurrency(totals.totalAktual, isHidden)}
            </p>
          </div>
        </div>

        {/* Sudah Dibayar */}
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#267C46] flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">SUDAH DIBAYAR</p>
            <p className="text-xs sm:text-base font-extrabold text-[#267C46] truncate mt-0.5">
              {formatCurrency(totals.totalDibayar || 0, isHidden)}
            </p>
          </div>
        </div>

        {/* Sisa Pembayaran */}
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">SISA PEMBAYARAN</p>
            <p className={`text-xs sm:text-base font-extrabold truncate mt-0.5 ${
              (totals.totalSisa || 0) > 0 ? 'text-rose-500' : 'text-rose-500'
            }`}>
              {formatCurrency(totals.totalSisa || 0, isHidden)}
            </p>
          </div>
        </div>
      </div>

      {/* Breakdown Alokasi Penanggung Jawab Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black text-slate-800 uppercase tracking-wider">
            ALOKASI PENANGGUNG JAWAB BIAYA
          </p>
          <span className="text-[11px] font-semibold text-slate-400">Pria vs Cewe vs Bersama</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {/* Pria */}
          <div className="bg-[#f4f8ff] border border-blue-100/90 rounded-2xl p-3 flex items-center space-x-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl overflow-hidden bg-[#e8e8e6] shadow-xs border border-slate-200/80 flex items-center justify-center shrink-0">
              <img src="/icons/pria_3d.png" alt="Pengantin Pria" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-blue-600 truncate">
                Pengantin Pria
              </p>
              <p className="text-sm font-extrabold text-slate-800 truncate mt-0.5">
                {formatCurrency(totals.totalByPayer?.PRIA?.me || totals.totalByPayer?.PRIA?.estimasi || 0, isHidden)}
              </p>
            </div>
          </div>
          {/* Wanita */}
          <div className="bg-[#fff5f6] border border-rose-100/90 rounded-2xl p-3 flex items-center space-x-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl overflow-hidden bg-[#f4f4f4] shadow-xs border border-slate-200/80 flex items-center justify-center shrink-0">
              <img src="/icons/cewe_3d.png" alt="Pengantin Cewe" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-rose-600 truncate">
                Pengantin Cewe
              </p>
              <p className="text-sm font-extrabold text-slate-800 truncate mt-0.5">
                {formatCurrency(totals.totalByPayer?.WANITA?.me || totals.totalByPayer?.WANITA?.estimasi || 0, isHidden)}
              </p>
            </div>
          </div>
          {/* Bersama */}
          <div className="bg-[#f0fdf4] border border-emerald-100/90 rounded-2xl p-3 flex items-center space-x-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl overflow-hidden bg-[#f6faf9] shadow-xs border border-slate-200/80 flex items-center justify-center shrink-0">
              <img src="/icons/bersama_3d.png" alt="Bersama" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-emerald-600 truncate">
                Bersama
              </p>
              <p className="text-sm font-extrabold text-slate-800 truncate mt-0.5">
                {formatCurrency(totals.totalByPayer?.BERSAMA?.me || totals.totalByPayer?.BERSAMA?.estimasi || 0, isHidden)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Status Anggaran Card (Estimasi vs Aktual) */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 font-bold">Status Anggaran (Estimasi vs Aktual)</p>
          <div className="flex items-baseline space-x-2 mt-0.5">
            <p className={`text-lg sm:text-xl font-extrabold ${
              totals.selisih >= 0 ? 'text-[#16a34a]' : 'text-rose-500'
            }`}>
              {totals.selisih >= 0 ? '+' : ''}{formatCurrency(totals.selisih, isHidden)}
            </p>
          </div>
        </div>
        <span className={`text-xs font-extrabold px-3.5 py-1.5 rounded-full border flex items-center space-x-1.5 ${
          totals.selisih >= 0 
            ? 'bg-[#e8f6ed] text-[#16a34a] border-emerald-200/80' 
            : 'bg-rose-50 text-rose-600 border-rose-100'
        }`}>
          <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{totals.selisih >= 0 ? 'Hemat' : 'Over Budget'}</span>
        </span>
      </div>

      {/* Filter Tabs by Payer */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 custom-scrollbar">
        {[
          { id: 'ALL', label: 'Semua Item', icon: '/icons/semua_3d.png' },
          { id: 'PRIA', label: 'Pengantin Pria', icon: '/icons/pria_3d.png' },
          { id: 'WANITA', label: 'Pengantin Cewe', icon: '/icons/cewe_3d.png' },
          { id: 'BERSAMA', label: 'Bersama', icon: '/icons/bersama_3d.png' },
        ].map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setSelectedPayerFilter(pill.id)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold shrink-0 flex items-center space-x-2 transition-all border ${
              selectedPayerFilter === pill.id
                ? 'bg-emerald-50 text-[#16a34a] border-emerald-300 shadow-xs scale-[1.02]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <img src={pill.icon} alt={pill.label} className="w-5 h-5 rounded-md object-cover overflow-hidden" />
            <span>{pill.label}</span>
          </button>
        ))}
      </div>

      {/* Search Bar & Sort Toggle Row */}
      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <SearchInput
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClear={() => setSearchTerm('')}
            placeholder="Cari item anggaran..."
          />
        </div>
        <button
          type="button"
          onClick={() => {
            if (sortOrder === null) setSortOrder('asc');
            else if (sortOrder === 'asc') setSortOrder('desc');
            else setSortOrder(null);
          }}
          className={`p-3 sm:p-3.5 rounded-2xl transition-all flex items-center justify-center shrink-0 border ${
            sortOrder
              ? 'bg-[#267C46] text-white border-[#267C46] shadow-xs'
              : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-slate-700 shadow-xs'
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

      {/* Budget Item Cards List */}
      <div className="space-y-4">
        {filteredBudgets.length === 0 ? (
          <EmptyState
            message={searchTerm ? `Tidak ada item budget yang cocok dengan "${searchTerm}"` : "Belum ada data anggaran pernikahan"}
            actionText="Tambah Item Budget"
            onAction={handleAdd}
          />
        ) : (
          filteredBudgets.map((budget) => (
            <div
              key={budget.id}
              className="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-emerald-100/60 space-y-3.5"
            >
              {/* Card Top Row: Badges & Circular Action Buttons */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                  <span className="w-7 h-7 rounded-full text-xs font-bold text-[#5C6F84] bg-[#F1F3F5] flex items-center justify-center shrink-0">
                    #{budget.itemNumber}
                  </span>
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide shrink-0 ${
                    budget.status === 'SUDAH'
                      ? 'bg-[#e8f6ed] text-[#267C46]'
                      : budget.status === 'PROSES' || budget.status === 'DALAM PROSES'
                      ? 'bg-amber-50 text-amber-600'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {budget.status || 'BELUM'}
                  </span>
                  {/* Payer Badge */}
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 flex items-center space-x-1.5 border ${
                    (budget.paidBy || 'BERSAMA') === 'PRIA'
                      ? 'bg-blue-50 text-blue-700 border-blue-100'
                      : (budget.paidBy || 'BERSAMA') === 'WANITA'
                      ? 'bg-rose-50 text-rose-700 border-rose-100'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                  }`}>
                    <img 
                      src={
                        (budget.paidBy || 'BERSAMA') === 'PRIA' 
                          ? '/icons/pria_3d.png' 
                          : (budget.paidBy || 'BERSAMA') === 'WANITA' 
                          ? '/icons/cewe_3d.png' 
                          : '/icons/bersama_3d.png'
                      } 
                      alt="" 
                      className="w-4 h-4 rounded-xs object-cover overflow-hidden" 
                    />
                    <span>{(budget.paidBy || 'BERSAMA') === 'PRIA' ? 'Pengantin Pria' : (budget.paidBy || 'BERSAMA') === 'WANITA' ? 'Pengantin Cewe' : 'Bersama'}</span>
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(budget)}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#e8f6ed] text-[#267C46] hover:bg-emerald-100 flex items-center justify-center transition-colors"
                    title="Edit Item Budget"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteClick(budget)}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-rose-50 text-rose-500 hover:bg-rose-100 flex items-center justify-center transition-colors"
                    title="Hapus Item Budget"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Item Title */}
              <h3 className="font-extrabold text-slate-800 text-base sm:text-lg tracking-tight leading-snug">
                {budget.itemName}
              </h3>

              {/* 3-Column Summary Box */}
              <div className="w-full bg-[#f8faf9] rounded-2xl p-3 sm:p-3.5 border border-slate-100 grid grid-cols-3 divide-x divide-slate-200/60 min-w-0">
                <div className="pr-2 sm:pr-3 min-w-0 overflow-hidden">
                  <p className="text-slate-400 text-[10px] sm:text-[11px] font-bold mb-0.5 block truncate">Estimasi</p>
                  <p className="font-extrabold text-slate-800 text-xs sm:text-sm leading-tight whitespace-nowrap truncate tracking-tight">
                    {formatCurrency(budget.estimasiBudget, isHidden)}
                  </p>
                </div>
                <div className="px-2 sm:px-3 min-w-0 overflow-hidden">
                  <p className="text-slate-400 text-[10px] sm:text-[11px] font-bold mb-0.5 block truncate">Aktual</p>
                  <p className="font-extrabold text-[#267C46] text-xs sm:text-sm leading-tight whitespace-nowrap truncate tracking-tight">
                    {formatCurrency(budget.aktualBudget, isHidden)}
                  </p>
                </div>
                <div className="pl-2 sm:pl-3 min-w-0 overflow-hidden">
                  <p className="text-slate-400 text-[10px] sm:text-[11px] font-bold mb-0.5 block truncate">Sisa</p>
                  <p className="font-extrabold text-rose-500 text-xs sm:text-sm leading-tight whitespace-nowrap truncate tracking-tight">
                    {formatCurrency(budget.sisaPembayaran, isHidden)}
                  </p>
                </div>
              </div>

              {/* Remarks Row at Bottom */}
              <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-600 truncate mr-2">
                  <FileText className="w-4 h-4 text-[#267C46] shrink-0" />
                  <span className="truncate">{budget.remarks || 'Tidak ada catatan'}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      {modalOpen && (
        <BudgetModal
          budget={editingBudget}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      <SuccessModal
        isOpen={successModalOpen}
        title={successData?.title || "Berhasil Disimpan!"}
        description={successData?.desc || "Data anggaran Anda telah berhasil disimpan."}
        imageSrc="/budget_success_3d.png"
        statIcon={Wallet}
        statLabel="Total Estimasi Budget"
        statValue={formatCurrency(totals.totalEstimasi || 0, isHidden)}
        onClose={() => setSuccessModalOpen(false)}
      />

      <DeleteConfirmModal
        isOpen={deleteConfirmOpen}
        title="Hapus Item Budget?"
        itemType="item budget"
        itemName={deletingBudget?.itemName || ''}
        onConfirm={handleConfirmDelete}
        onClose={() => {
          setDeleteConfirmOpen(false);
          setDeletingBudget(null);
        }}
      />
    </div>
  );
}
