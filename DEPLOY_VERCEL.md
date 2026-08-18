# 🚀 Deploy Seruna ke Vercel

## ✅ Firebase Sudah Setup!

Firebase config sudah terupdate dan siap deploy!

---

## 📋 Cara Deploy ke Vercel

### **Option 1: Via Vercel Dashboard (TERMUDAH)** ⭐

1. **Buka**: https://vercel.com
2. **Login** dengan GitHub account (atau buat akun baru)
3. Klik **"Add New Project"**
4. Klik **"Import Third-Party Git Repository"**
5. Paste repository URL atau upload folder project
6. **Project Name**: `seruna` (atau nama lain)
7. **Framework Preset**: Vite (auto-detect)
8. Klik **"Deploy"**
9. Tunggu 2-3 menit
10. **Done!** 🎉

URL: `seruna.vercel.app` atau custom domain

---

### **Option 2: Via Vercel CLI**

#### Install Vercel CLI:
```bash
npm install -g vercel
```

#### Deploy:
```bash
# Login
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

---

### **Option 3: Via GitHub (Auto-Deploy)**

#### 1. Push ke GitHub:

**Cara Manual (Tanpa Git CLI):**

a. Buka https://github.com/new
b. Repository name: `seruna-wedding-planner`
c. Create repository
d. Upload files:
   - Klik "uploading an existing file"
   - Drag & drop semua file project
   - Commit

**Atau via GitHub Desktop:**

a. Download: https://desktop.github.com/
b. Install dan login
c. Add repository → pilih folder Seruna
d. Publish to GitHub

#### 2. Connect Vercel:

a. Buka https://vercel.com
b. Klik "Import Project"
c. Select GitHub repository
d. Deploy!

**Setiap push ke GitHub = auto-deploy!** 🚀

---

## 🎯 Setelah Deploy

### URL Anda:
- Default: `seruna.vercel.app`
- Custom: `seruna-wedding-planner.vercel.app`
- Atau setup custom domain

### Test Aplikasi:
1. Buka URL Vercel
2. Register akun baru
3. Test semua fitur!

### Update Aplikasi:
- Via Vercel: Re-deploy dari dashboard
- Via GitHub: Push ke repository (auto-deploy)
- Via CLI: `vercel --prod`

---

## 🔧 Custom Domain (Optional)

1. Di Vercel Dashboard → Project Settings
2. **Domains** → Add Domain
3. Masukkan domain Anda (misal: `seruna.com`)
4. Update DNS records sesuai instruksi
5. Done!

Atau gunakan subdomain Vercel gratis: `seruna.vercel.app`

---

## 📊 Monitor Aplikasi

### Vercel Dashboard:
- Real-time analytics
- Performance metrics
- Error logs
- Deployment history

### Firebase Console:
- User authentication
- Database usage
- Storage

---

## ✅ Checklist Deploy

- [x] Firebase config updated
- [x] `vercel.json` created
- [x] `.gitignore` updated
- [ ] Test local (npm run dev)
- [ ] Build test (npm run build)
- [ ] Deploy ke Vercel
- [ ] Test di production URL
- [ ] Setup custom domain (optional)

---

## 🐛 Troubleshooting

### Build Error:
```bash
# Test build locally
npm run build
npm run preview
```

### Firebase Error di Production:
- Cek Firebase config
- Pastikan Firestore & Auth aktif
- Cek Security Rules

### 404 Error:
- `vercel.json` harus ada
- Framework preset harus Vite

---

## 🎉 Selamat!

Aplikasi Seruna sudah live di internet! 🌍

Share URL Anda:
- `https://seruna.vercel.app`
- Atau custom domain Anda

---

**Made with ❤️ by Seruna**
