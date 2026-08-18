import { useState } from 'react';
import { CheckSquare, Check, Plus, Edit2, Trash2 } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePhase, PHASES } from '../../context/PhaseContext';
import { useChecklists } from './hooks/useChecklists';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ChecklistModal from './components/ChecklistModal';
import SuccessModal from '../../components/Common/SuccessModal';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

import SearchInput from '../../components/Common/SearchInput';

export default function Checklist() {
  const { user } = useAuth();
  const { activePhase, currentPhaseConfig } = usePhase();
  const { 
    checklists, 
    progress, 
    periods, 
    loading, 
    toggleComplete,
    createChecklist,
    updateChecklist,
    deleteChecklist
  } = useChecklists(user?.uid);

  const [selectedPeriod, setSelectedPeriod] = useState('H-6 Bulan');
  const [modalOpen, setModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleToggle = async (id, isCompleted) => {
    try {
      await toggleComplete(id, isCompleted);
    } catch (error) {
      console.error('Error toggling checklist:', error);
    }
  };

  const handleAdd = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleEdit = (item, e) => {
    e.stopPropagation();
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDeleteClick = (item, e) => {
    e.stopPropagation();
    setDeletingItem(item);
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    try {
      await deleteChecklist(deletingItem.id);
      setDeletingItem(null);
    } catch (error) {
      console.error('Error deleting checklist:', error);
    }
  };

  const handleSave = async (itemData) => {
    try {
      const isNew = !editingItem;
      if (editingItem) {
        await updateChecklist(editingItem.id, itemData);
      } else {
        await createChecklist(itemData);
      }
      setModalOpen(false);
      if (isNew) {
        setShowSuccessModal(true);
      }
    } catch (error) {
      console.error('Error saving checklist:', error);
    }
  };

  const filteredChecklists = checklists.filter((item) => {
    const matchesPeriod = item.period === selectedPeriod;
    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesPeriod;

    const taskMatch = item.task?.toLowerCase().includes(query);
    const periodMatch = item.period?.toLowerCase().includes(query);

    return matchesPeriod && (taskMatch || periodMatch);
  });

  const completedCount = filteredChecklists.filter(item => item.isCompleted).length;
  const periodProgress = filteredChecklists.length > 0 
    ? Math.round((completedCount / filteredChecklists.length) * 100)
    : 0;

  if (loading) {
    return <LoadingSpinner />;
  }

  const pageTitle = activePhase === PHASES.LAMARAN 
    ? 'Checklist Persiapan Lamaran' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Checklist After Wedding' 
    : 'Checklist Persiapan Pernikahan';

  const pageSub = activePhase === PHASES.LAMARAN 
    ? 'Pantau progress & kelengkapan acara lamaran Anda' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Pantau checklist kebutuhan kehidupan pasca nikah' 
    : 'Pantau progress persiapan pernikahan Anda';

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mr-2">
              <CheckSquare className="w-5 h-5" />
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

      {/* Overall Progress */}
      <div className="bg-white rounded-3xl p-5 shadow-card border border-emerald-100/60">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-slate-800 text-sm">Progress Keseluruhan</h3>
          <span className="text-xl font-extrabold text-[#2E8B57]">{progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5">
          <div
            className="h-full bg-[#2E8B57] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Search Bar */}
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm('')}
        placeholder="Cari tugas checklist..."
      />

      {/* Period Tabs */}
      <div className="bg-white rounded-3xl p-3 shadow-card border border-emerald-100/60 overflow-x-auto no-scrollbar">
        <div className="flex space-x-2 min-w-max">
          {periods.map((period) => {
            const periodItems = checklists.filter(item => item.period === period);
            const periodCompleted = periodItems.filter(item => item.isCompleted).length;
            const periodTotal = periodItems.length;
            const isActive = selectedPeriod === period;
            
            return (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2.5 rounded-2xl font-bold text-xs transition-all ${
                  isActive
                    ? 'bg-[#2E8B57] text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-[#2E8B57]'
                }`}
              >
                <div>{period}</div>
                <div className={`text-[10px] mt-0.5 font-medium ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {periodCompleted}/{periodTotal} Selesai
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Period Progress */}
      <div className="bg-emerald-50/80 rounded-3xl p-4 border border-emerald-100">
        <div className="flex items-center justify-between mb-1.5">
          <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">{selectedPeriod}</h3>
          <span className="text-base font-extrabold text-[#2E8B57]">{periodProgress}%</span>
        </div>
        <div className="text-xs text-slate-600 mb-2 font-medium">
          {completedCount} dari {filteredChecklists.length} tugas selesai
        </div>
        <div className="w-full bg-white rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-[#2E8B57] rounded-full transition-all duration-300"
            style={{ width: `${periodProgress}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {filteredChecklists.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm
                ? `Tidak ada checklist yang cocok dengan "${searchTerm}"`
                : 'Tidak ada checklist untuk periode ini'}
            </p>
          </div>
        ) : (
          filteredChecklists.map((item) => (
            <div
              key={item.id}
              onClick={() => handleToggle(item.id, item.isCompleted)}
              className={`bg-white rounded-2xl p-4 shadow-card border border-emerald-100/60 transition-all card-hover cursor-pointer flex items-center justify-between ${
                item.isCompleted ? 'bg-emerald-50/40 border-emerald-200/80' : ''
              }`}
            >
              <div className="flex items-center space-x-3.5 flex-1 pr-2">
                <div
                  className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                    item.isCompleted
                      ? 'bg-[#2E8B57] border-[#2E8B57] text-white shadow-sm'
                      : 'border-slate-300 hover:border-[#2E8B57] bg-white'
                  }`}
                >
                  {item.isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
                <p
                  className={`text-xs font-semibold select-none leading-relaxed ${
                    item.isCompleted ? 'line-through text-slate-400' : 'text-slate-800'
                  }`}
                >
                  {item.task}
                </p>
              </div>

              <div className="flex items-center space-x-1 flex-shrink-0">
                <button
                  onClick={(e) => handleEdit(item, e)}
                  className="p-1.5 text-[#2E8B57] hover:bg-emerald-100/60 rounded-lg transition-colors"
                  aria-label="Edit"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => handleDeleteClick(item, e)}
                  className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                  aria-label="Hapus"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      {modalOpen && (
        <ChecklistModal
          item={editingItem}
          defaultPeriod={selectedPeriod}
          periods={periods}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      <SuccessModal
        isOpen={showSuccessModal}
        title="Tugas checklist berhasil ditambahkan!"
        description="Tugas baru telah ditambahkan ke dalam daftar checklist Anda."
        imageSrc="/checklist_success_3d.png"
        statIcon={CheckSquare}
        statLabel="Total Tugas"
        statValue={`${checklists.length} Tugas`}
        onClose={() => setShowSuccessModal(false)}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingItem)}
        title="Hapus Tugas Checklist?"
        itemType="tugas checklist"
        itemName={deletingItem?.task || deletingItem?.item || ''}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingItem(null)}
      />
    </div>
  );
}
