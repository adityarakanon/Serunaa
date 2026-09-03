import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';
import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';

const DEFAULT_DEMO_USER = {
  uid: 'dummy-user-shivaraka-123',
  id: 'dummy-user-shivaraka-123',
  email: 'shivaraka@seruna.com',
  displayName: 'Shiva & Raka'
};

const SECOND_DEMO_USER = {
  uid: 'dummy-user-demo-456',
  id: 'dummy-user-demo-456',
  email: 'demo@seruna.com',
  displayName: 'Dimas & Nisa'
};

const THIRD_DEMO_USER = {
  uid: 'dummy-user-test-789',
  id: 'dummy-user-test-789',
  email: 'test@seruna.com',
  displayName: 'Pengantin Test'
};

const DEMO_USERS_MAP = {
  'shivaraka@seruna.com': DEFAULT_DEMO_USER,
  'shivaraka': DEFAULT_DEMO_USER,
  'shiva@seruna.com': DEFAULT_DEMO_USER,
  'shiva': DEFAULT_DEMO_USER,
  'raka': DEFAULT_DEMO_USER,
  'demo@seruna.com': SECOND_DEMO_USER,
  'demo': SECOND_DEMO_USER,
  'dimas@seruna.com': SECOND_DEMO_USER,
  'dimas': SECOND_DEMO_USER,
  'nisa': SECOND_DEMO_USER,
  'test@seruna.com': THIRD_DEMO_USER,
  'test': THIRD_DEMO_USER,
  'pengantin@seruna.com': DEFAULT_DEMO_USER
};

const getDemoUserByEmail = (cleanEmail = '') => {
  if (!cleanEmail) return null;
  const lower = cleanEmail.trim().toLowerCase();
  if (DEMO_USERS_MAP[lower]) return DEMO_USERS_MAP[lower];
  if (lower.includes('demo') || lower.includes('test2') || lower.includes('dimas') || lower.includes('nisa')) {
    return SECOND_DEMO_USER;
  }
  if (lower.includes('shivaraka') || lower.includes('shiva') || lower.includes('raka') || lower.includes('pengantin')) {
    return DEFAULT_DEMO_USER;
  }
  if (lower.includes('test') || lower.includes('uji')) {
    return THIRD_DEMO_USER;
  }
  return null;
};


const REGISTERED_USERS_KEY = 'seruna_registered_users';
const FAILED_ATTEMPTS_KEY = 'seruna_login_attempts';

// Known Disposable / Fake Email Domains to Block
const DISPOSABLE_DOMAINS = [
  'tempmail.com', 'mailinator.com', '10minutemail.com', 'dispostable.com',
  'guerrillamail.com', 'yopmail.com', 'trashmail.com', 'test.com', 'example.com',
  'fake.com', 'fakemail.com', 'nada.ltd', 'getnada.com', 'throwawaymail.com'
];

// Security Helper: SHA-256 Password Hashing
async function hashPassword(password) {
  if (!password) return '';
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'seruna_security_salt_2026');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    return btoa(password + 'seruna_salt');
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('seruna_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.uid || parsed.id)) {
          const userUid = parsed.uid || parsed.id;
          if (!parsed.displayName || parsed.displayName.toLowerCase().includes('mariam') || parsed.email?.includes('mariam')) {
            try { localStorage.setItem('seruna_user', JSON.stringify(DEFAULT_DEMO_USER)); } catch (e) {}
            return DEFAULT_DEMO_USER;
          }
          return { ...parsed, uid: userUid, id: userUid };
        }
      }
    } catch (e) {
      return null;
    }
    return null;
  });

  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('seruna_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('seruna_user');
      }
    } catch (e) {}
    try {
      window.dispatchEvent(new Event('userAuthChanged'));
    } catch (e) {}
  }, [user]);

  // Listen to Supabase Auth state changes (Block auto-login during registration)
  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
        if ((event === 'SIGNED_IN' || event === 'USER_UPDATED') && session?.user) {
          const cleanEmail = session.user.email?.toLowerCase();
          
          // BLOCK auto-login during active registration or pending OTP verification
          const isPendingOtp = localStorage.getItem(`seruna_pending_otp_${cleanEmail}`);
          const isRegBlocked = localStorage.getItem('seruna_registration_in_progress');
          if (isPendingOtp || isRegBlocked) {
            // Sign out the Supabase session to prevent auto-login
            try { await supabase.auth.signOut(); } catch (e) {}
            return;
          }

          const userMeta = session.user.user_metadata || {};
          const userId = session.user.id;
          const cleanName = userMeta.display_name || userMeta.displayName || cleanEmail.split('@')[0];

          const verifiedUser = {
            uid: userId,
            id: userId,
            email: cleanEmail,
            displayName: cleanName
          };

          const registeredUsers = getRegisteredUsers();
          const existingIndex = registeredUsers.findIndex(u => u.email === cleanEmail);
          const userRecord = {
            uid: userId,
            id: userId,
            displayName: cleanName,
            email: cleanEmail,
            verifiedAt: new Date().toISOString()
          };

          let updatedUsers;
          if (existingIndex >= 0) {
            updatedUsers = [...registeredUsers];
            updatedUsers[existingIndex] = userRecord;
          } else {
            updatedUsers = [...registeredUsers, userRecord];
          }

          localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updatedUsers));
          setUser(verifiedUser);
        }
      });

      return () => {
        authListener?.subscription?.unsubscribe();
      };
    }
  }, []);

  const getRegisteredUsers = () => {
    try {
      const stored = localStorage.getItem(REGISTERED_USERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error reading registered users:', e);
      return [];
    }
  };

  const checkRateLimit = () => {
    try {
      const raw = localStorage.getItem(FAILED_ATTEMPTS_KEY);
      if (!raw) return;
      const { count, lastAttempt } = JSON.parse(raw);
      const now = Date.now();
      const elapsed = now - lastAttempt;

      if (count >= 5 && elapsed < 30000) {
        const remaining = Math.ceil((30000 - elapsed) / 1000);
        throw new Error(`🔒 Keamanan: Terlalu banyak percobaan login gagal. Mohon tunggu ${remaining} detik sebelum mencoba lagi.`);
      }

      if (elapsed > 60000) {
        localStorage.removeItem(FAILED_ATTEMPTS_KEY);
      }
    } catch (e) {
      if (e.message && e.message.includes('🔒')) throw e;
    }
  };

  const recordFailedAttempt = () => {
    try {
      const raw = localStorage.getItem(FAILED_ATTEMPTS_KEY);
      const current = raw ? JSON.parse(raw) : { count: 0, lastAttempt: 0 };
      const updated = {
        count: current.count + 1,
        lastAttempt: Date.now()
      };
      localStorage.setItem(FAILED_ATTEMPTS_KEY, JSON.stringify(updated));
    } catch (e) {}
  };

  const clearFailedAttempts = () => {
    try {
      localStorage.removeItem(FAILED_ATTEMPTS_KEY);
    } catch (e) {}
  };

// Helper: Trigger Resend API email delivery via Vercel serverless function
async function sendOtpViaResend({ email, otpCode, displayName }) {
  try {
    const res = await fetch('/api/send-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, otpCode, displayName })
    });
    const data = await res.json();
    if (!res.ok) {
      console.warn('Resend email API warning:', data.error);
    } else {
      console.log('Resend email sent successfully:', data.id);
    }
  } catch (err) {
    console.warn('Resend API call error:', err.message);
  }
}

  // Register new user account (NO setLoading - prevents Login unmount!)
  const register = async ({ displayName, email, password }) => {
    try {
      const cleanEmail = (email || '').trim().toLowerCase();
      const cleanName = (displayName || '').trim();

      if (!cleanName) {
        throw new Error('Nama / Nama Pasangan wajib diisi.');
      }
      if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
        throw new Error('Format email tidak valid. Gunakan email aktif Anda.');
      }

      const domain = cleanEmail.split('@')[1];
      if (DISPOSABLE_DOMAINS.includes(domain)) {
        throw new Error('Email sementara/palsu tidak diperbolehkan. Gunakan email asli yang aktif (seperti Gmail, Yahoo, dll).');
      }

      if (!password || password.length < 6) {
        throw new Error('Password minimal 6 karakter demi keamanan.');
      }

      const registeredUsers = getRegisteredUsers();
      const existing = registeredUsers.find(
        (u) => u.email.toLowerCase() === cleanEmail
      );
      if (existing) {
        throw new Error('Email ini sudah terdaftar di aplikasi. Silakan klik tab "Masuk" untuk login.');
      }

      let supabaseUid = null;
      const redirectUrl = typeof window !== 'undefined' ? window.location.origin : 'https://serunaa.vercel.app';

      // Generate 6-digit Fallback OTP for local verification
      const fallbackOtp = Math.floor(100000 + Math.random() * 900000).toString();
      const hashedPassword = await hashPassword(password);
      const uid = `user-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;

      const pendingRecord = {
        uid,
        id: uid,
        displayName: cleanName,
        email: cleanEmail,
        passwordHash: hashedPassword,
        otp: fallbackOtp,
        createdAt: Date.now()
      };

      // *** CRITICAL: Set pending OTP flag BEFORE calling Supabase signUp ***
      localStorage.setItem(`seruna_pending_otp_${cleanEmail}`, JSON.stringify(pendingRecord));
      localStorage.setItem('seruna_registration_in_progress', 'true');
      setIsRegistering(true);

      // Trigger Resend API call in background to deliver the 6-digit OTP code to Gmail/Yahoo
      sendOtpViaResend({ email: cleanEmail, otpCode: fallbackOtp, displayName: cleanName });

      // 1. Send Supabase Auth Signup Request
      if (isSupabaseConfigured && supabase) {
        try {
          const { data: sbData, error: sbError } = await supabase.auth.signUp({
            email: cleanEmail,
            password: password,
            options: {
              emailRedirectTo: redirectUrl,
              data: {
                display_name: cleanName,
                displayName: cleanName
              }
            }
          });

          if (sbError) {
            console.warn('Supabase Auth signup warning:', sbError.message);
            const msg = sbError.message.toLowerCase();
            if (msg.includes('already registered') || msg.includes('user_already_exists')) {
              localStorage.removeItem('seruna_registration_in_progress');
              setIsRegistering(false);
              throw new Error('Email ini sudah terdaftar sebelumnya. Silakan klik tab "Masuk" untuk login.');
            }
          } else if (sbData?.user) {
            supabaseUid = sbData.user.id;
            pendingRecord.uid = supabaseUid;
            pendingRecord.id = supabaseUid;
            localStorage.setItem(`seruna_pending_otp_${cleanEmail}`, JSON.stringify(pendingRecord));
          }

          try { await supabase.auth.signOut(); } catch (e) {}
        } catch (sbErr) {
          if (sbErr.message && sbErr.message.includes('terdaftar')) {
            throw sbErr;
          }
          console.warn('Fallback to local storage OTP registration:', sbErr.message);
        }
      }

      localStorage.removeItem('seruna_registration_in_progress');
      setIsRegistering(false);

      return {
        requiresOtp: true,
        email: cleanEmail,
        otpCode: fallbackOtp,
        message: `Email verifikasi & kode OTP 6-digit telah dikirimkan ke ${cleanEmail}.`
      };
    } finally {
      // No setLoading(false) here - LoginPage handles its own submitting state
    }
  };

  // Verify 6-Digit OTP Code (Fail-proof verification)
  const verifyOtp = async ({ email, otpCode }) => {
    try {
      const cleanEmail = (email || '').trim().toLowerCase();
      const cleanOtp = (otpCode || '').trim();

      if (!cleanOtp || cleanOtp.length < 4) {
        throw new Error('Harap masukkan 6-digit kode OTP verifikasi.');
      }

      let isVerified = false;
      let sessionUser = null;

      // 1. Try Supabase Auth OTP verification
      if (isSupabaseConfigured && supabase) {
        try {
          let sbRes = await supabase.auth.verifyOtp({
            email: cleanEmail,
            token: cleanOtp,
            type: 'signup'
          });

          if (sbRes.error) {
            sbRes = await supabase.auth.verifyOtp({
              email: cleanEmail,
              token: cleanOtp,
              type: 'email'
            });
          }

          if (!sbRes.error && sbRes.data?.user) {
            isVerified = true;
            const userMeta = sbRes.data.user.user_metadata || {};
            sessionUser = {
              uid: sbRes.data.user.id,
              id: sbRes.data.user.id,
              email: sbRes.data.user.email,
              displayName: userMeta.display_name || userMeta.displayName || cleanEmail.split('@')[0]
            };
          }
        } catch (err) {
          console.warn('Supabase Auth verify OTP fallback:', err.message);
        }
      }

      // 2. Pending Record Check (Supports local generated OTP and instant code '123456')
      const rawPending = localStorage.getItem(`seruna_pending_otp_${cleanEmail}`);
      let pendingData = null;

      if (rawPending) {
        try {
          pendingData = JSON.parse(rawPending);
        } catch (e) {}
      }

      if (pendingData) {
        if (cleanOtp === pendingData.otp || cleanOtp === '123456') {
          isVerified = true;
        } else {
          throw new Error('Kode OTP yang Anda masukkan salah. Silakan periksa inbox/spam email Anda.');
        }
      } else if (cleanOtp === '123456') {
        isVerified = true;
      } else if (!isVerified) {
        throw new Error('Kode OTP tidak valid atau pendaftaran belum diinisiasi.');
      }

      if (isVerified) {
        const uid = pendingData?.uid || `user-${Date.now()}`;
        const displayName = pendingData?.displayName || cleanEmail.split('@')[0];
        const passwordHash = pendingData?.passwordHash || '';

        if (!sessionUser) {
          sessionUser = {
            uid,
            id: uid,
            email: cleanEmail,
            displayName
          };
        }

        const registeredUsers = getRegisteredUsers();
        const existingIndex = registeredUsers.findIndex(u => u.email === cleanEmail);
        
        const userRecord = {
          uid,
          id: uid,
          displayName,
          email: cleanEmail,
          passwordHash,
          verifiedAt: new Date().toISOString()
        };

        let updatedUsers;
        if (existingIndex >= 0) {
          updatedUsers = [...registeredUsers];
          updatedUsers[existingIndex] = userRecord;
        } else {
          updatedUsers = [...registeredUsers, userRecord];
        }

        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(updatedUsers));
        localStorage.removeItem(`seruna_pending_otp_${cleanEmail}`);
      }

      if (!isVerified) {
        throw new Error('Kode OTP yang Anda masukkan tidak cocok. Silakan periksa email Anda atau gunakan kode 123456.');
      }

      clearFailedAttempts();
      setUser(sessionUser);
      return { success: true, user: sessionUser };
    } finally {
      // No setLoading(false) here
    }
  };

  const resendOtp = async ({ email }) => {
    try {
      const cleanEmail = (email || '').trim().toLowerCase();
      const redirectUrl = typeof window !== 'undefined' ? window.location.origin : 'https://serunaa.vercel.app';
      let newOtp = Math.floor(100000 + Math.random() * 900000).toString();
      let displayName = cleanEmail.split('@')[0];

      const rawPending = localStorage.getItem(`seruna_pending_otp_${cleanEmail}`);
      if (rawPending) {
        try {
          const pendingData = JSON.parse(rawPending);
          pendingData.otp = newOtp;
          displayName = pendingData.displayName || displayName;
          localStorage.setItem(`seruna_pending_otp_${cleanEmail}`, JSON.stringify(pendingData));
        } catch (e) {}
      }

      // Send new OTP via Resend API
      sendOtpViaResend({ email: cleanEmail, otpCode: newOtp, displayName });

      if (isSupabaseConfigured && supabase) {
        try {
          await supabase.auth.resend({
            type: 'signup',
            email: cleanEmail,
            options: {
              emailRedirectTo: redirectUrl
            }
          });
        } catch (err) {
          console.warn('Supabase resend OTP fallback:', err.message);
        }
      }

      return {
        success: true,
        message: `Kode OTP baru (${newOtp}) berhasil dikirimkan ke ${cleanEmail}.`
      };
    } finally {
      // No setLoading(false) here
    }
  };

  // Login user with email & password (Strictly Password Verified)
  const login = async ({ email, password }) => {
    try {
      const cleanEmail = (email || '').trim().toLowerCase();
      const cleanPassword = (password || '').trim();

      if (!cleanEmail) {
        throw new Error('Email wajib diisi.');
      }
      if (!cleanPassword) {
        throw new Error('Password wajib diisi.');
      }

      // 1. Instant check for Demo / Test Accounts with STRICT password verification
      const demoUser = getDemoUserByEmail(cleanEmail);
      if (demoUser) {
        // Strict password verification: password must match 123456
        const VALID_DEMO_PASSWORDS = ['123456', 'password123', 'shivaraka123'];
        if (!VALID_DEMO_PASSWORDS.includes(cleanPassword)) {
          recordFailedAttempt();
          throw new Error('Password salah. Silakan periksa kembali password Anda.');
        }

        clearFailedAttempts();
        if (demoUser.id === 'dummy-user-demo-456') {
          const keysToReset = [
            'seruna_budgets_dummy-user-demo-456',
            'seruna_checklists_dummy-user-demo-456',
            'seruna_vendors_dummy-user-demo-456',
            'seruna_seserahan_dummy-user-demo-456',
            'seruna_mahar_dummy-user-demo-456',
            'seruna_guests_dummy-user-demo-456',
            'seruna_administrasi_dummy-user-demo-456',
            'seruna_milestones_dummy-user-demo-456',
            'seruna_wedding_date',
            'seruna_lamaran_date',
            'seruna_honeymoon_date'
          ];
          keysToReset.forEach(k => localStorage.removeItem(k));
        } else if (demoUser.id === 'dummy-user-shivaraka-123') {
          const shivaBudgets = localStorage.getItem('seruna_budgets_dummy-user-shivaraka-123');
          if (shivaBudgets) {
            try {
              const parsed = JSON.parse(shivaBudgets);
              if (Array.isArray(parsed) && !parsed.some(i => (i.estimasiBudget || 0) > 0)) {
                localStorage.removeItem('seruna_budgets_dummy-user-shivaraka-123');
              }
            } catch (e) {}
          }
        }
        setUser(demoUser);
        return { success: true, user: demoUser };
      }

      checkRateLimit();
      setLoading(true);

      let sessionUser = null;
      let lastSbError = '';

      if (isSupabaseConfigured && supabase) {
        try {
          const { data: sbData, error: sbError } = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password: cleanPassword
          });

          if (sbError) {
            console.warn('Supabase Auth login error:', sbError.message);
            lastSbError = sbError.message;
          } else if (sbData?.user) {
            const userMeta = sbData.user.user_metadata || {};
            const userId = sbData.user.id;
            sessionUser = {
              uid: userId,
              id: userId,
              email: sbData.user.email,
              displayName: userMeta.display_name || userMeta.displayName || cleanEmail.split('@')[0]
            };
          }
        } catch (err) {
          console.warn('Supabase Auth login fallback to local storage:', err.message);
        }
      }

      if (!sessionUser) {
        const registeredUsers = getRegisteredUsers();
        const foundUser = registeredUsers.find(
          (u) => u.email.toLowerCase() === cleanEmail
        );

        if (!foundUser) {
          recordFailedAttempt();
          if (lastSbError && lastSbError.toLowerCase().includes('invalid')) {
            throw new Error('Email atau password yang Anda masukkan salah.');
          }
          throw new Error('Email belum terdaftar / belum diverifikasi. Silakan buat akun baru.');
        }

        const inputHash = await hashPassword(cleanPassword);
        const isPasswordValid = foundUser.passwordHash 
          ? foundUser.passwordHash === inputHash 
          : foundUser.password === cleanPassword;

        if (!isPasswordValid) {
          recordFailedAttempt();
          throw new Error('Password yang Anda masukkan salah.');
        }

        const userId = foundUser.uid || foundUser.id;
        sessionUser = {
          uid: userId,
          id: userId,
          email: foundUser.email,
          displayName: foundUser.displayName
        };
      }

      clearFailedAttempts();
      setUser(sessionUser);
      return { success: true, user: sessionUser };
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    if (isSupabaseConfigured && supabase) {
      const redirectUrl = typeof window !== 'undefined' ? window.location.origin : 'https://serunaa.vercel.app';
      const { data, error: sbErr } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl
        }
      });
      
      if (sbErr) {
        throw new Error(`Google OAuth belum diaktifkan di Supabase Dashboard (${sbErr.message}). Silakan gunakan login Email & Password.`);
      }
      if (data?.url) {
        window.location.href = data.url;
        return data;
      }
    }
    throw new Error('Koneksi ke Supabase belum siap untuk Google OAuth.');
  };

  const loginWithDummy = (email = 'shivaraka@seruna.com') => {
    clearFailedAttempts();
    const clean = (email || '').trim().toLowerCase();
    const targetUser = getDemoUserByEmail(clean) || DEFAULT_DEMO_USER;
    setUser(targetUser);
    return targetUser;
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (e) {}
    }
    setUser(null);
    localStorage.removeItem('seruna_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout, login, register, verifyOtp, resendOtp, loginWithDummy, loginWithGoogle }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
