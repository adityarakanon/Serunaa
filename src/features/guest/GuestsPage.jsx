import { useState } from 'react';
import { Users, Plus, Edit2, Trash2, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePhase, PHASES } from '../../context/PhaseContext';
import { useGuests } from './hooks/useGuests';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import GuestModal from './components/GuestModal';
import GuestSuccessModal from './components/GuestSuccessModal';
import GuestDeleteModal from './components/GuestDeleteModal';

import SearchInput from '../../components/Common/SearchInput';

export default function Guests() {
  const { user } = useAuth();
  const { activePhase } = usePhase();
  const { 
    guests, 
    stats, 
    loading, 
    createGuest, 
    updateGuest, 
    deleteGuest 
  } = useGuests(user?.uid);

  const [modalOpen, setModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [editingGuest, setEditingGuest] = useState(null);
  const [deletingGuest, setDeletingGuest] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAdd = () => {
    setEditingGuest(null);
    setModalOpen(true);
  };

  const handleEdit = (guest) => {
    setEditingGuest(guest);
    setModalOpen(true);
  };

  const handleDeleteClick = (guest) => {
    setDeletingGuest(guest);
  };

  const handleConfirmDelete = async (id) => {
    try {
      await deleteGuest(id);
      setDeletingGuest(null);
    } catch (error) {
      console.error('Error deleting guest:', error);
    }
  };

  const handleSave = async (guestData) => {
    try {
      const isNew = !editingGuest;
      if (editingGuest) {
        await updateGuest(editingGuest.id, guestData);
      } else {
        await createGuest(guestData);
      }
      setModalOpen(false);
      if (isNew) {
        setShowSuccessModal(true);
      }
    } catch (error) {
      console.error('Error saving guest:', error);
    }
  };

  const filteredGuests = guests.filter((guest) => {
    const matchesCategory =
      selectedFilter === 'Semua' ? true :
      selectedFilter === 'Hadir' ? guest.attendance === 'Ya' :
      selectedFilter === 'Ragu' ? guest.attendance === 'Belum Tahu' :
      guest.attendance === 'Tidak';

    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesCategory;

    const nameMatch = guest.namaLengkap?.toLowerCase().includes(query);
    const relasiMatch = guest.relasi?.toLowerCase().includes(query);
    const statusRelasiMatch = guest.statusRelasi?.toLowerCase().includes(query);

    return matchesCategory && (nameMatch || relasiMatch || statusRelasiMatch);
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  const pageTitle = activePhase === PHASES.LAMARAN 
    ? 'Daftar Undangan Lamaran' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Daftar Kontak pasca Nikah' 
    : 'Daftar Tamu Undangan';

  const pageSub = activePhase === PHASES.LAMARAN 
    ? 'Daftar tamu keluarga & kerabat dekat acara lamaran' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Kelola kontak relasi & kerabat keluarga' 
    : 'Kelola RSVP & konfirmasi kehadiran tamu';

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mr-2">
              <Users className="w-5 h-5" />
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

      {/* Hero Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#2E8B57] rounded-3xl p-4 text-white shadow-floating">
          <p className="text-emerald-100 text-xs font-medium mb-1">Total Undangan</p>
          <p className="text-2xl font-extrabold">{stats.totalGuests} Undangan</p>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 text-slate-800">
          <p className="text-slate-400 text-xs font-medium mb-1">Konfirmasi Hadir</p>
          <p className="text-2xl font-extrabold text-[#2E8B57]">{stats.attendingCount} Hadir</p>
        </div>
      </div>

      {/* Attendance Stats Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-emerald-50/80 rounded-2xl p-3 border border-emerald-100 flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#2E8B57] shrink-0" />
          <div>
            <p className="text-[10px] font-bold text-emerald-800">Hadir</p>
            <p className="text-xs font-extrabold text-[#2E8B57]">{stats.attendingCount}</p>
          </div>
        </div>
        <div className="bg-amber-50/80 rounded-2xl p-3 border border-amber-100 flex items-center space-x-2">
          <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <div>
            <p className="text-[10px] font-bold text-amber-800">Belum Tahu</p>
            <p className="text-xs font-extrabold text-amber-600">{stats.unknownCount}</p>
          </div>
        </div>
        <div className="bg-rose-50/80 rounded-2xl p-3 border border-rose-100 flex items-center space-x-2">
          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <div>
            <p className="text-[10px] font-bold text-rose-800">Halangan</p>
            <p className="text-xs font-extrabold text-rose-600">{stats.notAttendingCount}</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm('')}
        placeholder="Cari nama tamu, relasi, status..."
      />

      {/* Category Pills */}
      <div className="bg-white rounded-3xl p-3 shadow-card border border-emerald-100/60 flex space-x-2">
        {['Semua', 'Hadir', 'Ragu', 'Halangan'].map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`flex-1 py-2 rounded-2xl text-xs font-bold transition-all ${
              selectedFilter === filter
                ? 'bg-[#2E8B57] text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-[#2E8B57]'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Guest List */}
      <div className="space-y-3">
        {filteredGuests.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm 
                ? `Tidak ada tamu yang cocok dengan "${searchTerm}"`
                : 'Belum ada tamu terdaftar'}
            </p>
          </div>
        ) : (
          filteredGuests.map((guest) => (
            <div
              key={guest.id}
              className="bg-white rounded-3xl p-4 shadow-card border border-emerald-100/60 card-hover"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 text-xs sm:text-sm mb-1">
                    {guest.namaLengkap}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-[#2E8B57] border border-emerald-100">
                      {guest.relasi}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                      {guest.statusRelasi}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      guest.attendance === 'Ya' ? 'bg-emerald-50 text-[#2E8B57] border border-emerald-100' :
                      guest.attendance === 'Tidak' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                      'bg-amber-50 text-amber-600 border border-amber-100'
                    }`}>
                      {guest.attendance || 'Belum Tahu'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium flex items-center">
                    <Users className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
                    <span>{guest.jumlahAnak || 1} orang</span>
                  </p>
                </div>
                <div className="flex space-x-1 ml-2">
                  <button
                    onClick={() => handleEdit(guest)}
                    className="p-2 text-[#2E8B57] hover:bg-emerald-50 rounded-xl transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteClick(guest)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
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
        <GuestModal
          guest={editingGuest}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      {showSuccessModal && (
        <GuestSuccessModal
          totalGuestsCount={stats.totalGuests}
          onClose={() => setShowSuccessModal(false)}
        />
      )}

      {deletingGuest && (
        <GuestDeleteModal
          guest={deletingGuest}
          onConfirm={handleConfirmDelete}
          onClose={() => setDeletingGuest(null)}
        />
      )}
    </div>
  );
}
