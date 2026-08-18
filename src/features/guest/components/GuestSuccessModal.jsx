import { Users } from 'lucide-react';

export default function GuestSuccessModal({ totalGuestsCount, onClose }) {
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-[28px] w-full max-w-[310px] sm:max-w-[330px] p-5 sm:p-6 shadow-2xl border border-emerald-100/80 text-center animate-scale-up space-y-3.5">
        {/* 3D Illustration shrunk by 20% */}
        <div className="relative pt-1">
          <img 
            src="/guest_success_3d.png" 
            alt="Tamu Berhasil Ditambahkan" 
            className="w-36 h-36 sm:w-40 sm:h-40 mx-auto object-contain filter drop-shadow-md"
          />
        </div>

        {/* Text Section */}
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#1C2A23] tracking-tight">
            Tamu berhasil ditambahkan!
          </h2>
          <p className="text-[11px] text-slate-400 font-medium leading-relaxed max-w-[220px] mx-auto">
            Data tamu telah tersimpan dalam daftar undangan Anda.
          </p>
        </div>

        {/* Total Tamu Summary Box */}
        <div className="bg-[#F5F9F6] border border-emerald-100/80 rounded-2xl p-3 flex items-center space-x-3 text-left">
          <div className="w-9 h-9 rounded-full bg-emerald-100/70 text-[#267C46] flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 stroke-[2.2]" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400">Total Tamu</p>
            <p className="text-xs sm:text-sm font-extrabold text-[#267C46]">
              {totalGuestsCount} Orang Terdaftar
            </p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className="w-full bg-[#356D48] hover:bg-[#267C46] text-white font-bold py-3 px-5 rounded-full text-xs shadow-md hover:shadow-lg transition-all"
        >
          Oke, Mengerti
        </button>
      </div>
    </div>
  );
}
