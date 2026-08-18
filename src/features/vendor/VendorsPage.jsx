import { useState } from 'react';
import { Building2, Plus, Edit2, Trash2, Phone, MapPin, CheckCircle2, FileText } from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import { usePrivacy } from '../../context/PrivacyContext';
import { usePhase, PHASES } from '../../context/PhaseContext';
import { useVendors } from './hooks/useVendors';
import { formatCurrency } from '../../utils/formatters';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import VendorModal from './components/VendorModal';
import SuccessModal from '../../components/Common/SuccessModal';
import DeleteConfirmModal from '../../components/Common/DeleteConfirmModal';
import { notificationService } from '../notifications/services/notificationService';

import SearchInput from '../../components/Common/SearchInput';

export default function Vendors() {
  const { user } = useAuth();
  const { isHidden } = usePrivacy();
  const { activePhase } = usePhase();
  const { 
    vendors, 
    categories, 
    loading, 
    createVendor, 
    updateVendor, 
    deleteVendor,
    toggleVendorSelect
  } = useVendors(user?.uid);

  const [modalOpen, setModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);
  const [deletingVendor, setDeletingVendor] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAdd = () => {
    setEditingVendor(null);
    setModalOpen(true);
  };

  const handleEdit = (vendor) => {
    setEditingVendor(vendor);
    setModalOpen(true);
  };

  const handleDeleteClick = (vendor) => {
    setDeletingVendor(vendor);
  };

  const handleConfirmDelete = async (id) => {
    try {
      await deleteVendor(id);
      setDeletingVendor(null);
    } catch (error) {
      console.error('Error deleting vendor:', error);
    }
  };

  const handleSave = async (vendorData) => {
    try {
      const isNew = !editingVendor;
      if (editingVendor) {
        await updateVendor(editingVendor.id, vendorData);
      } else {
        await createVendor(vendorData);
      }
      setModalOpen(false);
      if (isNew) {
        setShowSuccessModal(true);
      }
      notificationService.notifyActivity(user?.id || 'default', {
        category: 'Vendor',
        title: isNew ? 'Menambahkan Vendor Baru' : 'Memperbarui Data Vendor',
        desc: `Vendor "${vendorData.namaVendor}" (${vendorData.kategori}) berhasil disimpan.`,
        link: '/vendors'
      });
    } catch (error) {
      console.error('Error saving vendor:', error);
    }
  };

  const filteredVendors = vendors.filter((vendor) => {
    const matchesCategory = selectedCategory === 'Semua' || vendor.kategori === selectedCategory;
    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesCategory;

    const nameMatch = vendor.namaVendor?.toLowerCase().includes(query);
    const categoryMatch = vendor.kategori?.toLowerCase().includes(query);
    const addressMatch = vendor.alamat?.toLowerCase().includes(query);
    const phoneMatch = vendor.noHP?.toLowerCase().includes(query);
    const descMatch = vendor.keterangan?.toLowerCase().includes(query);

    return matchesCategory && (nameMatch || categoryMatch || addressMatch || phoneMatch || descMatch);
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  const pageTitle = activePhase === PHASES.LAMARAN 
    ? 'Vendor Acara Lamaran' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Vendor & Layanan Pasca Nikah' 
    : 'Daftar Vendor Pernikahan';

  const pageSub = activePhase === PHASES.LAMARAN 
    ? 'Bandingkan & pilih vendor terbaik acara lamaran Anda' 
    : activePhase === PHASES.AFTER_WEDDING 
    ? 'Kontak penyedia layanan & vendor hunian' 
    : 'Bandingkan & pilih vendor pernikahan';

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800 flex items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E8B57] flex items-center justify-center mr-2">
              <Building2 className="w-5 h-5" />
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

      {/* Search Bar */}
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm('')}
        placeholder="Cari nama vendor, kategori, alamat..."
      />

      {/* Category Pills */}
      <div className="bg-white rounded-3xl p-3 shadow-card border border-emerald-100/60 overflow-x-auto no-scrollbar">
        <div className="flex space-x-2 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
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

      {/* Vendor List */}
      <div className="space-y-3">
        {filteredVendors.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card border border-emerald-100/60">
            <p className="text-slate-400 font-medium text-xs">
              {searchTerm
                ? `Tidak ada vendor yang cocok dengan "${searchTerm}"`
                : 'Belum ada vendor terdaftar'}
            </p>
          </div>
        ) : (
          filteredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className={`bg-white rounded-3xl p-4 shadow-card border transition-all ${
                vendor.isSelected 
                  ? 'border-[#2E8B57] ring-1 ring-[#2E8B57]/30' 
                  : 'border-emerald-100/60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-[#2E8B57] border border-emerald-100">
                      {vendor.kategori}
                    </span>
                    {vendor.isSelected && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Vendor Terpilih</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-slate-800 text-xs sm:text-sm mb-1">
                    {vendor.namaVendor}
                  </h3>

                  {vendor.alamat && (
                    <p className="text-xs text-slate-500 mb-1 flex items-center">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
                      <span>{vendor.alamat}</span>
                    </p>
                  )}

                  {vendor.noHP && (
                    <p className="text-xs text-slate-500 mb-3 flex items-center">
                      <Phone className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
                      <span>{vendor.noHP}</span>
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {vendor.hargaPaket1 && (
                      <div className="bg-slate-50 p-2.5 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Paket 1</p>
                        <p className="font-extrabold text-slate-800 text-xs">
                          {formatCurrency(vendor.hargaPaket1, isHidden)}
                        </p>
                      </div>
                    )}
                    {vendor.hargaPaket2 && (
                      <div className="bg-slate-50 p-2.5 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Paket 2</p>
                        <p className="font-extrabold text-[#2E8B57] text-xs">
                          {formatCurrency(vendor.hargaPaket2, isHidden)}
                        </p>
                      </div>
                    )}
                  </div>

                  {vendor.keterangan && (
                    <p className="text-xs text-slate-500 mt-2 font-medium flex items-center">
                      <FileText className="w-3.5 h-3.5 mr-1 text-[#2E8B57] shrink-0" />
                      <span>{vendor.keterangan}</span>
                    </p>
                  )}
                </div>

                <div className="flex space-x-1 ml-2">
                  <button
                    onClick={() => handleEdit(vendor)}
                    className="p-2 text-[#2E8B57] hover:bg-emerald-50 rounded-xl transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteClick(vendor)}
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
        <VendorModal
          vendor={editingVendor}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      <SuccessModal
        isOpen={showSuccessModal}
        title="Vendor berhasil ditambahkan!"
        description="Data vendor telah tersimpan dalam daftar Anda."
        imageSrc="/vendor_success_3d.png"
        statIcon={Building2}
        statLabel="Total Vendor"
        statValue={`${vendors.length} Vendor`}
        onClose={() => setShowSuccessModal(false)}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingVendor)}
        title="Hapus Vendor?"
        itemType="vendor"
        itemName={deletingVendor?.vendorName || deletingVendor?.namaVendor || ''}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingVendor(null)}
      />
    </div>
  );
}
