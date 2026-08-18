# 💍 Seruna - Wedding Planner App

Seruna adalah aplikasi wedding planner berbasis web untuk membantu calon pengantin mengelola persiapan pernikahan mereka dengan mudah dan terorganisir.

## ✨ Fitur Utama

Seruna hadir dengan 8 modul lengkap untuk membantu persiapan pernikahan Anda:

### 1. 📋 Checklist Persiapan Nikah
- Timeline persiapan dari H-6 bulan sampai H-1 bulan
- Progress tracking untuk setiap periode
- Checklist lengkap sesuai standar persiapan nikah

### 2. 💰 Budget Management
- Pencatatan anggaran estimasi dan aktual
- Tracking pembayaran (uang muka, sudah dibayar, sisa)
- Summary budget dengan visualisasi
- CRUD lengkap untuk semua item budget

### 3. 👥 Manajemen Tamu
- Database tamu undangan
- Tracking kehadiran (Hadir/Tidak/Belum Tahu)
- Filter berdasarkan relasi (CPW/CPP/Keduanya)
- Statistik tamu dan jumlah anak
- Search dan filter advanced

### 4. 🏢 List Vendor
- Database vendor pernikahan (WO, Fotografer, Venue, Catering, dll)
- Informasi kontak dan harga paket
- Marking vendor terpilih
- Kategori lengkap vendor pernikahan

### 5. 🎁 Seserahan
- List item seserahan per kategori
- Budget tracking untuk setiahan
- Link produk dan brand
- Progress monitoring

### 6. 📄 Administrasi KUA
- Checklist dokumen untuk calon pengantin wanita
- Checklist dokumen untuk calon pengantin pria
- Progress tracking per calon

### 7. 📅 Timeline
- Jadwal tugas persiapan
- Status tracking (Selesai/Proses/Pending)
- Catatan untuk setiap tugas

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **Database**: Firebase Firestore (Cloud Database)
- **Authentication**: Firebase Auth
- **Date Utilities**: date-fns

## 📦 Instalasi

### Prerequisites
- Node.js 18+ 
- NPM atau Yarn
- Akun Firebase

### Setup Firebase

1. Buat project baru di [Firebase Console](https://console.firebase.google.com/)
2. Aktifkan Firestore Database (mode production atau test)
3. Aktifkan Authentication (Email/Password)
4. Copy kredensial Firebase Anda
5. Update file `src/services/firebase.js` dengan kredensial Anda:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🎨 UI/UX Design

- **Mobile-First**: Didesain khusus untuk pengalaman mobile yang optimal
- **Modern & Clean**: Interface yang bersih dengan gradient primary (blue) dan pink
- **User-Friendly**: Navigasi intuitif dengan bottom navigation bar
- **Responsive**: Tampil sempurna di semua ukuran layar
- **Interactive**: Animasi smooth dan feedback visual yang jelas

## 📱 Struktur Navigasi

### Bottom Navigation
- Home: Dashboard & statistik
- Checklist: Timeline persiapan
- Budget: Manajemen anggaran
- Tamu: Daftar undangan
- Seserahan: List seserahan

### Sidebar Menu
- Vendor: Database vendor
- Administrasi: Checklist KUA
- Timeline: Jadwal tugas
- Settings: Pengaturan
- Logout: Keluar aplikasi

## 🔥 Fitur Firebase

### Firestore Collections

1. **budgets**: Anggaran pernikahan
2. **guests**: Daftar tamu
3. **checklists**: Checklist persiapan
4. **vendors**: Database vendor
5. **seserahan**: List seserahan
6. **administrasi**: Dokumen KUA
7. **timeline**: Jadwal tugas

### Security Rules

Pastikan setup Firestore Security Rules dengan benar:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 🛠️ Development

### Struktur Folder

```
src/
├── components/        # Reusable components
│   ├── Layout/       # Navigation & layout components
│   ├── Budget/       # Budget related components
│   ├── Guest/        # Guest related components
│   ├── Vendor/       # Vendor related components
│   └── Seserahan/    # Seserahan related components
├── pages/            # Page components
├── services/         # Firebase & API services
├── App.jsx           # Main app component
└── main.jsx          # Entry point
```

### Adding New Features

1. Buat service di `src/services/` untuk handle Firestore operations
2. Buat page component di `src/pages/`
3. Buat modal/form component jika diperlukan
4. Tambahkan route di `App.jsx`
5. Update navigation jika perlu

## 🎯 Roadmap

- [ ] Export data ke Excel/PDF
- [ ] Reminder & notifications
- [ ] Sharing dengan pasangan (multi-user)
- [ ] Upload foto dokumentasi
- [ ] Integration dengan vendor online
- [ ] Template undangan digital
- [ ] Budget calculator & recommendations

## 📝 License

MIT License - Feel free to use for personal or commercial projects

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

Untuk bantuan dan pertanyaan, silakan buat issue di repository ini.

---

**Seruna - Dibuat dengan ❤️ untuk membantu calon pengantin merencanakan hari spesial mereka**
