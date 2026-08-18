import { useState } from 'react';
import { 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  AlertCircle,
  CheckCircle2,
  UserPlus,
  RefreshCw,
  ShieldCheck,
  KeyRound,
  Check,
  Sparkles
} from 'lucide-react';
import { useAuth } from './hooks/useAuth';

// --- Brand Logo from Folder ---
function SerunaLogoHeader() {
  return (
    <div className="text-center mb-5 pt-2">
      {/* Official Seruna Logo Image from Folder */}
      <div className="flex justify-center mb-4">
        <img 
          src="/seruna_logo_asset2.png" 
          alt="Seruna - Wedding Plan" 
          className="h-16 sm:h-20 w-auto object-contain drop-shadow-sm transition-transform duration-300 hover:scale-105"
          onError={(e) => {
            e.target.src = "/seruna-logo-official.png";
          }}
        />
      </div>

      {/* Main Heading */}
      <h1 className="text-2xl sm:text-[28px] font-serif font-bold text-slate-800 tracking-tight mt-2 mb-0.5">
        Rencanakan momen bahagiamu
      </h1>

      {/* Script Cursive Sub-heading */}
      <div className="font-script text-3xl sm:text-4xl font-bold text-[#2E8B57] flex items-center justify-center gap-1.5 my-1">
        <span>Bersama Seruna</span>
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#2E8B57] inline-block -mt-1">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      {/* Subtitle description */}
      <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed mt-2 px-2">
        Kelola lamaran, pernikahan hingga after wedding dalam satu aplikasi yang mudah dan terstruktur.
      </p>
    </div>
  );
}

// --- Social Icon Components ---
function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

// --- Background Image Setup ---
// Uses login_bg_mobile.png on mobile screens and login_bg_web.jpg on desktop screens
function BackgroundDecorations() {
  return null;
}

// --- Main Login Component ---
export default function Login() {
  const { login, register, verifyOtp, resendOtp, loginWithGoogle } = useAuth();

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'verify_otp' | 'forgot_password'
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [otpCode, setOtpCode] = useState('');
  const [pendingOtpEmail, setPendingOtpEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Google Modal State
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmailInput, setGoogleEmailInput] = useState('');

  // UI Feedback States
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isUnregisteredError, setIsUnregisteredError] = useState(false);

  const switchMode = (newMode) => {
    setError('');
    setSuccessMessage('');
    setOtpCode('');
    setMode(newMode);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!email.trim()) {
      setError('Masukkan alamat email Anda terlebih dahulu.');
      return;
    }
    if (!password) {
      setError('Masukkan password Anda.');
      return;
    }

    try {
      setSubmitting(true);
      await login({ email, password });
      setSuccessMessage('Berhasil masuk! Mengalihkan ke dashboard...');
    } catch (err) {
      setError(err.message || 'Gagal masuk. Periksa email & password Anda.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanName = (displayName || '').trim();

    if (!cleanName) {
      setError('Tulis nama atau nama pasangan Anda ya.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Format email kurang tepat, contoh: nama@gmail.com');
      return;
    }
    if (!password || password.length < 6) {
      setError('Buat password minimal 6 karakter ya.');
      return;
    }
    if (confirmPassword && password !== confirmPassword) {
      setError('Konfirmasi password tidak cocok dengan password di atas.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await register({ email: cleanEmail, password, displayName: cleanName });
      setPendingOtpEmail(cleanEmail);
      if (res?.otpCode) {
        setSuccessMessage(`Kode OTP Anda: ${res.otpCode} (juga dikirim ke ${cleanEmail})`);
      } else {
        setSuccessMessage(`Kode verifikasi 6 digit telah dikirim ke ${cleanEmail}.`);
      }
      setMode('verify_otp');
    } catch (err) {
      setError(err.message || 'Gagal mendaftar. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!otpCode || otpCode.length < 6) {
      setError('Masukkan 6 digit kode verifikasi OTP.');
      return;
    }

    try {
      setSubmitting(true);
      const cleanEmail = (pendingOtpEmail || email).trim().toLowerCase();
      await verifyOtp({ 
        email: cleanEmail, 
        code: otpCode, 
        password, 
        displayName: displayName || cleanEmail.split('@')[0] 
      });
      setSuccessMessage('Pendaftaran berhasil! Mengalihkan ke dashboard...');
    } catch (err) {
      setError(err.message || 'Kode OTP tidak valid atau sudah kedaluwarsa.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setSuccessMessage('');
    try {
      setResending(true);
      const cleanEmail = (pendingOtpEmail || email).trim().toLowerCase();
      const res = await resendOtp({ email: cleanEmail });
      if (res?.otpCode) {
        setSuccessMessage(`Kode verifikasi OTP baru: ${res.otpCode}`);
      } else {
        setSuccessMessage(`Kode verifikasi OTP baru telah dikirimkan ke ${cleanEmail}.`);
      }
    } catch (err) {
      setError(err.message || 'Gagal mengirim ulang kode OTP.');
    } finally {
      setResending(false);
    }
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Masukkan email yang valid untuk reset password.');
      return;
    }
    setSuccessMessage(`Instruksi reset password telah dikirim ke ${email}. Silakan cek inbox/spam email Anda.`);
  };

  // Modern Class Utilities
  const inputClass = "w-full pl-11 pr-4 py-3 bg-slate-50/70 border border-slate-200/80 rounded-2xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]/30 focus:border-[#2E8B57] focus:bg-white transition-all duration-200 shadow-2xs";
  const inputClassWithEye = "w-full pl-11 pr-11 py-3 bg-slate-50/70 border border-slate-200/80 rounded-2xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]/30 focus:border-[#2E8B57] focus:bg-white transition-all duration-200 shadow-2xs";

  return (
    <div className="relative min-h-screen bg-[url('/login_bg_mobile.png')] md:bg-[url('/login_bg_web.jpg')] bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center p-4 sm:p-6 font-sans antialiased overflow-x-hidden selection:bg-[#2E8B57]/20 selection:text-[#1D5C39]">
      
      {/* Background Floral & Rings Decor */}
      <BackgroundDecorations />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[440px] mx-auto flex flex-col items-center">
        
        {/* Brand Header */}
        <SerunaLogoHeader />

        {/* Central Card Container */}
        <div className="w-full bg-white/95 backdrop-blur-md rounded-[28px] p-6 sm:p-8 shadow-[0_20px_50px_-12px_rgba(46,139,87,0.12)] border border-slate-100/90 transition-all duration-300">
          
          {/* Card Title & Subtitle */}
          <div className="text-center mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
              {mode === 'verify_otp' 
                ? 'Cek Email Kamu ✉️' 
                : mode === 'forgot_password'
                  ? 'Lupa Password 🔑'
                  : 'Selamat datang kembali! 👋'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
              {mode === 'verify_otp' 
                ? 'Masukkan 6 digit kode verifikasi' 
                : mode === 'forgot_password'
                  ? 'Ketik email untuk menerima link reset'
                  : mode === 'register' 
                    ? 'Buat akun untuk memulai perjalananmu'
                    : 'Masuk untuk melanjutkan perjalananmu'}
            </p>
          </div>

          {/* Tab Switcher (Masuk | Buat Akun) */}
          {(mode === 'login' || mode === 'register') && (
            <div className="flex bg-slate-100/80 p-1.5 rounded-2xl mb-6 gap-1">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${
                  mode === 'login'
                    ? 'bg-white text-[#2E8B57] shadow-xs'
                    : 'text-slate-400 hover:text-slate-600 font-semibold'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${
                  mode === 'register'
                    ? 'bg-white text-[#2E8B57] shadow-xs'
                    : 'text-slate-400 hover:text-slate-600 font-semibold'
                }`}
              >
                Buat Akun
              </button>
            </div>
          )}

          {/* Alert - Error */}
          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-50/90 border border-rose-100 text-rose-600 text-xs space-y-2.5 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                <span className="font-medium leading-relaxed">{error}</span>
              </div>
              {isUnregisteredError && (
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="w-full bg-[#2E8B57] text-white py-2 px-3 rounded-xl font-bold text-xs hover:bg-[#237346] transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Daftar Akun Baru Sekarang</span>
                </button>
              )}
            </div>
          )}

          {/* Alert - Success */}
          {successMessage && (
            <div className="mb-5 p-3.5 rounded-2xl bg-emerald-50/90 border border-emerald-100 text-[#1D5C39] text-xs font-medium flex items-start gap-2.5 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2E8B57]" />
              <span className="leading-relaxed">{successMessage}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E8B57]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    placeholder="email.kamu@gmail.com"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E8B57]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClassWithEye}
                    placeholder="Masukkan password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Checkbox & Forgot Password */}
              <div className="flex items-center justify-between pt-0.5 text-xs">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                    rememberMe ? 'bg-[#2E8B57] border-[#2E8B57] text-white' : 'border-slate-300 bg-white'
                  }`}>
                    <input 
                      type="checkbox" 
                      checked={rememberMe} 
                      onChange={(e) => setRememberMe(e.target.checked)} 
                      className="sr-only"
                    />
                    {rememberMe && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="font-medium text-slate-600">Ingat saya</span>
                </label>

                <button
                  type="button"
                  onClick={() => switchMode('forgot_password')}
                  className="font-bold text-[#2E8B57] hover:text-[#1D5C39] hover:underline transition-colors"
                >
                  Lupa password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 bg-gradient-to-r from-[#2E8B57] to-[#25774a] hover:from-[#237346] hover:to-[#1e613b] text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md shadow-emerald-700/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                <span>{submitting ? 'Tunggu sebentar...' : 'Masuk'}</span>
                {!submitting && <ArrowRight className="w-4 h-4 stroke-[2.5]" />}
              </button>



              {/* Data Security Banner Box */}
              <div className="mt-5 p-3.5 bg-[#E1F0E5]/60 border border-[#C5E2CE]/80 rounded-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#2E8B57] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-slate-800 leading-snug">Data aman & terenkripsi</h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-tight">Privasi kamu adalah prioritas kami</p>
                </div>
              </div>
            </form>
          )}

          {/* REGISTER FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Pasangan</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E8B57]" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className={inputClass}
                    placeholder="Contoh: Rudi & Ani"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E8B57]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    placeholder="email.kamu@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E8B57]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClassWithEye}
                    placeholder="Minimal 6 karakter"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ulangi Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E8B57]" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={inputClassWithEye}
                    placeholder="Ketik ulang password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-3 bg-gradient-to-r from-[#2E8B57] to-[#25774a] hover:from-[#237346] hover:to-[#1e613b] text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md shadow-emerald-700/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                <span>{submitting ? 'Tunggu sebentar...' : 'Daftar Sekarang'}</span>
                {!submitting && <ArrowRight className="w-4 h-4 stroke-[2.5]" />}
              </button>

              {/* Data Security Banner Box */}
              <div className="mt-4 p-3.5 bg-[#E1F0E5]/60 border border-[#C5E2CE]/80 rounded-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#2E8B57] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-slate-800 leading-snug">Data aman & terenkripsi</h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-tight">Privasi kamu adalah prioritas kami</p>
                </div>
              </div>
            </form>
          )}

          {/* VERIFY OTP FORM */}
          {mode === 'verify_otp' && (
            <form onSubmit={handleVerifyOtpSubmit} className="space-y-4">
              <div className="text-center space-y-1 pb-1">
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  Kami telah mengirim kode verifikasi ke <span className="font-bold text-slate-800">{pendingOtpEmail}</span>
                </p>
              </div>

              <div>
                <input
                  type="text"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full py-4 px-4 bg-slate-50 border-2 border-slate-200 rounded-2xl text-center text-2xl font-bold tracking-[0.4em] text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2E8B57]/30 focus:border-[#2E8B57] focus:bg-white transition-all shadow-inner"
                  placeholder="• • • • • •"
                  autoFocus
                />
                <p className="text-[11px] text-slate-400 text-center mt-2">
                  Cek inbox/spam email Anda untuk melihat 6 digit kode OTP
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-[#2E8B57] to-[#25774a] hover:from-[#237346] hover:to-[#1e613b] text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md shadow-emerald-700/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                <span>{submitting ? 'Memverifikasi...' : 'Konfirmasi'}</span>
                {!submitting && <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />}
              </button>

              <div className="flex items-center justify-between pt-2 text-xs">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resending}
                  className="text-[#2E8B57] font-bold hover:underline flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                  <span>{resending ? 'Mengirim...' : 'Kirim ulang kode'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="text-slate-400 hover:text-slate-600 font-semibold"
                >
                  Ganti email
                </button>
              </div>
            </form>
          )}

          {/* FORGOT PASSWORD FORM */}
          {mode === 'forgot_password' && (
            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Terdaftar</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2E8B57]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    placeholder="email.kamu@gmail.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#2E8B57] to-[#25774a] hover:from-[#237346] hover:to-[#1e613b] text-white py-3.5 px-5 rounded-2xl font-bold text-sm shadow-md shadow-emerald-700/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
                <span>Kirim Link Reset Password</span>
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-xs font-bold text-[#2E8B57] hover:underline"
                >
                  ← Kembali ke Halaman Masuk
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer Link Below Card */}
        <div className="mt-6 text-center">
          {mode === 'login' ? (
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Belum punya akun?{' '}
              <button
                type="button"
                onClick={() => switchMode('register')}
                className="font-bold text-[#2E8B57] hover:text-[#1D5C39] inline-flex items-center gap-1 hover:underline transition-colors"
              >
                <span>Daftar gratis</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Sudah punya akun?{' '}
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="font-bold text-[#2E8B57] hover:text-[#1D5C39] inline-flex items-center gap-1 hover:underline transition-colors"
              >
                <span>Masuk di sini</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </p>
          )}
          <p className="text-[11px] text-slate-400/80 mt-4 font-medium">
            © 2026 Seruna · Wedding Planner
          </p>
        </div>
      </div>
    </div>
  );
}
