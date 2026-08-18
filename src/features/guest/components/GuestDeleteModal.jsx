import DeleteConfirmModal from '../../../components/Common/DeleteConfirmModal';

export default function GuestDeleteModal({ guest, onConfirm, onClose }) {
  return (
    <DeleteConfirmModal
      isOpen={!!guest}
      title="Hapus Tamu Undangan?"
      itemType="tamu"
      itemName={guest?.namaLengkap}
      onConfirm={() => onConfirm(guest?.id)}
      onClose={onClose}
    />
  );
}
