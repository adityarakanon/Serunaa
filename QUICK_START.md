# ⚡ Quick Start Guide - Seruna (Wedding Planner App)

## 🎯 Goal
Aplikasi ini membantu Anda mengelola semua persiapan pernikahan dalam satu tempat!

---

## 🚀 Setup dalam 5 Menit

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Firebase

#### A. Buat Firebase Project
1. Kunjungi: https://console.firebase.google.com/
2. Klik "Add Project"
3. Nama project: `seruna-wedding-planner` (atau bebas)
4. Finish setup

#### B. Aktifkan Firestore
1. Sidebar > Firestore Database
2. Create Database
3. Start in **test mode** (untuk development)
4. Pilih region: `asia-southeast2` (Jakarta)

#### C. Aktifkan Authentication
1. Sidebar > Authentication
2. Get Started
3. Sign-in method > Email/Password > **Enable**

#### D. Get Firebase Config
1. Project Overview > Web icon (</>)
2. Register app: `wedding-planner-web`
3. Copy configuration

#### E. Update Config
Buka `src/services/firebase.js` dan ganti dengan config Anda:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Run Development Server
```bash
npm run dev
```

Buka browser: http://localhost:3000

---

## 📱 Cara Menggunakan

### 1. Register Akun
- Masukkan email & password
- Klik "Daftar"

### 2. Explore Fitur

#### 🏠 Home
- Lihat dashboard & statistik
- Quick access ke semua menu

#### ✅ Checklist
- Pilih periode (H-6 sampai H-1)
- Centang tugas yang sudah selesai
- Lihat progress

#### 💰 Budget
- Klik "+" untuk tambah item budget
- Isi nama item, estimasi, aktual
- Track pembayaran

#### 👥 Tamu
- Tambah daftar tamu undangan
- Filter by relasi & kehadiran
- Search nama tamu

#### 🎁 Seserahan
- Buat list seserahan per kategori
- Tambah link produk & brand
- Track budget seserahan

#### 🏢 Vendor
- Database vendor pernikahan
- Simpan kontak & harga
- Mark vendor terpilih

#### 📄 Administrasi
- Checklist dokumen KUA
- Centang dokumen yang sudah siap
- Terpisah untuk CPW & CPP

#### 📅 Timeline
- Lihat jadwal tugas
- Track status (Selesai/Proses/Pending)

---

## 💡 Tips Penggunaan

### Memulai
1. **Hari 1**: Setup budget & tentukan tanggal
2. **Hari 2**: Buat daftar tamu kasar
3. **Hari 3**: Mulai survey vendor
4. **Hari 4**: Buat list seserahan
5. **Hari 5**: Cek checklist & administrasi

### Best Practices
- ✅ Update data secara berkala
- ✅ Backup penting: export/screenshot
- ✅ Koordinasi dengan pasangan
- ✅ Set deadline untuk setiap tugas
- ✅ Review budget setiap minggu

---

## 🎨 Navigasi

### Bottom Navigation (Always Visible)
- 🏠 **Home**: Dashboard
- ✅ **Checklist**: Timeline persiapan
- 💰 **Budget**: Anggaran
- 👥 **Tamu**: Undangan
- 🎁 **Seserahan**: Gift items

### Sidebar Menu (Klik icon menu di navbar)
- 🏢 **Vendor**: Database vendor
- 📄 **Administrasi**: Dokumen KUA
- 📅 **Timeline**: Jadwal tugas
- ⚙️ **Settings**: Pengaturan (coming soon)
- 🚪 **Logout**: Keluar

---

## 🔥 Fitur Favorit

### 1. Auto Budget Calculator
- Otomatis hitung selisih budget
- Indikator surplus/deficit

### 2. Guest Statistics
- Auto count tamu by relasi
- Track kehadiran real-time

### 3. Progress Tracking
- Visual progress bar
- Percentage completion

### 4. Smart Checklist
- Default items sesuai timeline
- Auto-populate H-6 sampai H-1

---

## 🐛 Troubleshooting

### "Missing or insufficient permissions"
**Solusi**: 
- Pastikan sudah login
- Cek Firebase Security Rules di console

### Data tidak tersimpan
**Solusi**:
- Cek koneksi internet
- Cek console browser untuk error
- Pastikan Firebase config benar

### Lupa password
**Solusi**:
- Fitur reset password (bisa ditambahkan)
- Atau buat akun baru (development)

---

## 📞 Need Help?

### Dokumentasi Lengkap
- 📖 `README.md` - Overview & features
- 🔥 `SETUP_FIREBASE.md` - Firebase setup detail
- 🚀 `DEPLOYMENT.md` - Deploy ke production
- 📋 `FITUR_LENGKAP.md` - Daftar semua fitur

### Resources
- [Firebase Docs](https://firebase.google.com/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## ✨ Pro Tips

### Untuk Pengantin
1. **Update rutin**: Set jadwal update data setiap minggu
2. **Backup data**: Screenshot penting / export
3. **Share access**: Koordinasi dengan pasangan
4. **Set reminders**: Gunakan calendar untuk deadline

### Untuk Developer
1. **Custom branding**: Ganti logo & warna di `tailwind.config.js`
2. **Add features**: Struktur code modular & mudah extend
3. **Deploy**: Gratis di Vercel/Netlify (lihat DEPLOYMENT.md)
4. **Monitor**: Setup Firebase Analytics

---

## 🎉 Selamat!

Anda sudah siap menggunakan Wedding Planner App! 

**Happy Wedding Planning with Seruna! 💍✨**

---

## 🆘 Quick Commands

```bash
# Development
npm run dev

# Build production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install

# Clear & reinstall
rm -rf node_modules && npm install
```

---

**Made with ❤️ by Seruna - for your special day!**
