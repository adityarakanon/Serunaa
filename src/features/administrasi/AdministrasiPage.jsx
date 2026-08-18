import { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Circle,
  Plus, 
  Edit2, 
  Trash2
} from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { useAdministrasi } from './hooks/useAdministrasi';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import AdministrasiModal from './components/AdministrasiModal';
import SuccessModal from '../../components/Common/SuccessModal';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';

import SearchInput from '../../components/Common/SearchInput';

export default function Administrasi() {
  const { user } = useAuth();
  const { 
    docs, 
    loading, 
    createDoc, 
    updateDoc, 
    toggleDoc, 
    deleteDoc 
  } = useAdministrasi(user?.uid);

  const [activeCategory, setActiveCategory] = useState('Wanita');
  const [modalOpen, setModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);
  const [deletingDoc, setDeletingDoc] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleStatus = (id, currentCompleted) => {
    toggleDoc(id, currentCompleted);
  };

  const handleAdd = () => {
    setEditingDoc(null);
    setModalOpen(true);
  };

  const handleEdit = (doc, e) => {
    e.stopPropagation();
    setEditingDoc(doc);
    setModalOpen(true);
  };

  const handleDeleteClick = (doc, e) => {
    e.stopPropagation();
    setDeletingDoc(doc);
  };

  const handleConfirmDelete = async () => {
    if (!deletingDoc) return;
    await deleteDoc(deletingDoc.id);
    setDeletingDoc(null);
  };

  const handleSave = async (docData) => {
    const isNew = !editingDoc;
    if (editingDoc) {
      await updateDoc(editingDoc.id, docData);
    } else {
      const categoryCount = docs.filter(d => d.category === docData.category).length;
      await createDoc({
        ...docData,
        no: categoryCount + 1
      });
    }
    setModalOpen(false);
    if (isNew) {
      setShowSuccessModal(true);
    }
  };

  const filteredDocs = docs.filter((d) => {
    const matchesCategory = activeCategory === 'Semua' || d.category === activeCategory;
    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesCategory;

    const syaratMatch = d.syarat?.toLowerCase().includes(query);
    const categoryMatch = d.category?.toLowerCase().includes(query);

    return matchesCategory && (syaratMatch || categoryMatch);
  });

  const wanitaDocs = docs.filter(d => d.category === 'Wanita');
  const priaDocs = docs.filter(d => d.category === 'Pria');

  const wanitaDone = wanitaDocs.filter(d => d.isCompleted).length;
  const priaDone = priaDocs.filter(d => d.isCompleted).length;

  const wanitaProgress = wanitaDocs.length > 0 ? Math.round((wanitaDone / wanitaDocs.length) * 100) : 0;
  const priaProgress = priaDocs.length > 0 ? Math.round((priaDone / priaDocs.length) * 100) : 0;

  if (loading) {
    return <LoadingSpinner message="Memuat dokumen KUA..." />;
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#267C46] flex items-center justify-center mr-2">
              <FileText className="w-5 h-5" />
            </div>
            Administrasi KUA
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Checklist dokumen syarat nikah CPW & CPP
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="bg-[#267C46] hover:bg-[#1d6337] text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-sm transition-all flex items-center space-x-1"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah</span>
        </button>
      </div>

      {/* Progress Cards per Category */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-700">Wanita (CPW)</span>
            <span className="text-xs font-extrabold text-[#267C46]">{wanitaProgress}%</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium mb-2">{wanitaDone}/{wanitaDocs.length} Dokumen Siap</p>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-[#267C46] rounded-full transition-all duration-300" style={{ width: `${wanitaProgress}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-slate-700">Pria (CPP)</span>
            <span className="text-xs font-extrabold text-[#267C46]">{priaProgress}%</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium mb-2">{priaDone}/{priaDocs.length} Dokumen Siap</p>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-[#267C46] rounded-full transition-all duration-300" style={{ width: `${priaProgress}%` }} />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm('')}
        placeholder="Cari dokumen KUA..."
      />

      {/* Category Pills Tab */}
      <div className="bg-white rounded-3xl p-3 shadow-card border border-emerald-100/60 flex space-x-2">
        <button
          onClick={() => setActiveCategory('Wanita')}
          className={`flex-1 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeCategory === 'Wanita'
              ? 'bg-[#267C46] text-white shadow-sm'
              : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-[#267C46]'
          }`}
        >
          Pengantin Wanita (CPW)
        </button>
        <button
          onClick={() => setActiveCategory('Pria')}
          className={`flex-1 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeCategory === 'Pria'
              ? 'bg-[#267C46] text-white shadow-sm'
              : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-[#267C46]'
          }`}
        >
          Pengantin Pria (CPP)
        </button>
        <button
          onClick={() => setActiveCategory('Semua')}
          className={`px-3 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeCategory === 'Semua'
              ? 'bg-[#267C46] text-white shadow-sm'
              : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-[#267C46]'
          }`}
        >
          Semua
        </button>
      </div>

      {/* Table / Document List */}
      <div className="space-y-2.5">
        {filteredDocs.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm
                ? `Tidak ada dokumen KUA yang cocok dengan "${searchTerm}"`
                : 'Belum ada syarat dokumen terdaftar'}
            </p>
          </div>
        ) : (
          filteredDocs.map((doc, idx) => (
            <div
              key={doc.id}
              onClick={() => toggleStatus(doc.id, doc.isCompleted)}
              className="bg-white rounded-3xl p-3.5 shadow-card border border-emerald-100/60 flex items-center justify-between cursor-pointer card-hover transition-all"
            >
              <div className="flex items-start space-x-3 flex-1 mr-2">
                {/* Checkbox Icon */}
                <div className="mt-0.5 shrink-0">
                  {doc.isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-[#267C46]" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    {activeCategory === 'Semua' && (
                      <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-[#267C46] border border-emerald-100">
                        {doc.category === 'Wanita' ? 'CPW' : 'CPP'}
                      </span>
                    )}
                  </div>
                  <h3 className={`text-xs sm:text-sm font-semibold mt-0.5 ${
                    doc.isCompleted ? 'line-through text-slate-400' : 'text-slate-800'
                  }`}>
                    {doc.syarat}
                  </h3>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                {/* Status Badge */}
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                  doc.isCompleted 
                    ? 'bg-emerald-50 text-[#267C46] border border-emerald-100' 
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {doc.isCompleted ? 'Siap' : 'Belum'}
                </span>

                {/* Edit Button */}
                <button
                  onClick={(e) => handleEdit(doc, e)}
                  className="p-1.5 text-[#267C46] hover:bg-emerald-50 rounded-xl transition-colors"
                  aria-label="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                {/* Delete Button */}
                <button
                  onClick={(e) => handleDeleteClick(doc, e)}
                  className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      {modalOpen && (
        <AdministrasiModal
          docItem={editingDoc}
          defaultCategory={activeCategory === 'Semua' ? 'Wanita' : activeCategory}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      <SuccessModal
        isOpen={showSuccessModal}
        title="KUA Doc berhasil ditambahkan!"
        description="Dokumen KUA telah tersimpan dalam dokumen pernikahan Anda."
        imageSrc="/kuadoc_success_3d.png"
        statIcon={FileText}
        statLabel="Total Dokumen KUA"
        statValue={`${docs.length} Dokumen`}
        onClose={() => setShowSuccessModal(false)}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingDoc)}
        title="Hapus Dokumen KUA?"
        itemType="dokumen KUA"
        itemName={deletingDoc?.syarat || deletingDoc?.item || ''}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingDoc(null)}
      />
    </div>
  );
}
