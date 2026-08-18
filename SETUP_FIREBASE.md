# 🔥 Panduan Setup Firebase untuk Seruna (Wedding Planner App)

## 1. Membuat Project Firebase

1. Buka [Firebase Console](https://console.firebase.google.com/)
2. Klik **"Add project"** atau **"Tambah project"**
3. Masukkan nama project: `wedding-planner` (atau nama lain)
4. (Opsional) Aktifkan Google Analytics
5. Klik **"Create project"**

## 2. Setup Firebase Authentication

1. Di sidebar, pilih **Authentication**
2. Klik **"Get started"**
3. Pilih tab **"Sign-in method"**
4. Aktifkan **"Email/Password"**
5. Klik **"Save"**

## 3. Setup Firestore Database

1. Di sidebar, pilih **Firestore Database**
2. Klik **"Create database"**
3. Pilih **"Start in production mode"** (atau test mode untuk development)
4. Pilih lokasi server (pilih yang terdekat dengan lokasi Anda, misalnya: `asia-southeast2` untuk Jakarta)
5. Klik **"Enable"**

### Setup Security Rules

Setelah database dibuat, ganti Security Rules dengan:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read and write their own data
    match /{collection}/{document=**} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
    
    // Allow users to create documents with their userId
    match /{collection}/{document} {
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## 4. Mendapatkan Firebase Configuration

1. Di Project Overview, klik icon **Web** (</>) untuk menambah app
2. Daftar app Anda dengan nickname: `wedding-planner-web`
3. **Jangan centang** "Also set up Firebase Hosting"
4. Klik **"Register app"**
5. Copy konfigurasi Firebase yang muncul

Akan terlihat seperti ini:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "wedding-planner-xxxxx.firebaseapp.com",
  projectId: "wedding-planner-xxxxx",
  storageBucket: "wedding-planner-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxx"
};
```

## 5. Update Konfigurasi di Aplikasi

1. Buka file `src/services/firebase.js`
2. Ganti konfigurasi dengan kredensial Firebase Anda:

```javascript
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN_HERE",
  projectId: "PASTE_YOUR_PROJECT_ID_HERE",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID_HERE",
  appId: "PASTE_YOUR_APP_ID_HERE"
};
```

3. Save file

## 6. Testing

1. Jalankan aplikasi: `npm run dev`
2. Buka browser ke `http://localhost:3000`
3. Coba register akun baru dengan email dan password
4. Setelah login, coba tambah data budget atau tamu
5. Cek di Firebase Console > Firestore Database, data seharusnya muncul

## 7. Firestore Collections yang Akan Dibuat Otomatis

Saat Anda mulai menggunakan aplikasi, collections berikut akan otomatis dibuat:

- `budgets` - Data anggaran pernikahan
- `guests` - Data tamu undangan
- `checklists` - Data checklist persiapan
- `vendors` - Data vendor pernikahan
- `seserahan` - Data seserahan
- `administrasi` - Data dokumen administrasi
- `timeline` - Data timeline tugas

## 8. Tips Production

### Security Rules Production

Untuk production, gunakan rules yang lebih ketat:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /budgets/{budgetId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
    
    match /guests/{guestId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
    
    match /checklists/{checklistId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
    
    match /vendors/{vendorId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
    
    match /seserahan/{seserahanId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### Indexes

Jika query Anda membutuhkan composite index, Firebase akan memberi error dengan link untuk membuat index. Cukup klik link tersebut.

### Backup

Aktifkan automatic backup di Firebase Console untuk keamanan data.

## 9. Troubleshooting

### Error: "Missing or insufficient permissions"
- Cek Security Rules di Firestore
- Pastikan user sudah login
- Pastikan setiap data memiliki field `userId`

### Error: "Firebase: Error (auth/...)"
- Cek apakah Email/Password auth sudah diaktifkan
- Cek format email dan password valid

### Data tidak muncul
- Cek di Firebase Console apakah data ter-save
- Cek Console Browser untuk error
- Pastikan userId sesuai dengan user yang login

## 10. Free Tier Limits

Firebase Free Tier (Spark Plan):
- **Firestore**: 
  - 50,000 reads/day
  - 20,000 writes/day
  - 20,000 deletes/day
  - 1 GB storage
- **Authentication**: Unlimited

Untuk wedding planner personal, free tier lebih dari cukup!

---

**Selamat mencoba! 🎉**
