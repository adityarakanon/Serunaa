export function FullScreenSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f4f9f5]">
      <div className="text-center bg-white p-8 rounded-3xl shadow-card border border-emerald-100/80">
        <div className="w-12 h-12 border-4 border-[#2E8B57] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-600 font-bold text-xs">{message}</p>
      </div>
    </div>
  );
}

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-[#2E8B57] border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default LoadingSpinner;
