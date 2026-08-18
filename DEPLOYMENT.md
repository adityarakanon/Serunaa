# 🚀 Panduan Deploy Seruna (Wedding Planner App)

## Option 1: Deploy ke Vercel (Recommended - Free & Easy)

### Prerequisites
- Akun [Vercel](https://vercel.com) (bisa login dengan GitHub)
- Git repository (GitHub/GitLab/Bitbucket)

### Steps

1. **Push code ke GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Deploy di Vercel**
   - Login ke [Vercel](https://vercel.com)
   - Klik **"Add New Project"**
   - Import repository GitHub Anda
   - Vercel akan auto-detect Vite config
   - Klik **"Deploy"**

3. **Setup Environment Variables** (jika perlu)
   - Di Vercel project settings
   - Tambahkan environment variables jika ada

4. **Done!** 🎉
   - Aplikasi akan live di: `your-app.vercel.app`
   - Auto-deploy setiap push ke main branch

### Advantages
✅ Free hosting
✅ Auto SSL certificate
✅ Global CDN
✅ Auto-deploy dari Git
✅ Unlimited bandwidth

---

## Option 2: Deploy ke Netlify (Alternative)

### Steps

1. **Build aplikasi**
```bash
npm run build
```

2. **Deploy via Netlify CLI**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

3. **Atau via Netlify UI**
   - Drag & drop folder `dist` ke [Netlify Drop](https://app.netlify.com/drop)

---

## Option 3: Deploy ke Firebase Hosting

### Prerequisites
- Firebase CLI installed
- Firebase project sudah setup

### Steps

1. **Install Firebase CLI**
```bash
npm install -g firebase-tools
```

2. **Login ke Firebase**
```bash
firebase login
```

3. **Initialize Firebase Hosting**
```bash
firebase init hosting
```

Pilih:
- Use existing project: pilih project wedding planner Anda
- Public directory: `dist`
- Configure as single-page app: `Yes`
- Automatic builds: `No`

4. **Build aplikasi**
```bash
npm run build
```

5. **Deploy**
```bash
firebase deploy --only hosting
```

6. **Done!**
   - Aplikasi live di: `your-project.web.app`

---

## Option 4: Manual Deploy (VPS/Shared Hosting)

### Prerequisites
- VPS atau Shared Hosting dengan Node.js support
- SSH access

### Steps

1. **Build aplikasi**
```bash
npm run build
```

2. **Upload folder `dist` ke server**
   - Via FTP/SFTP
   - Upload ke public_html atau www folder

3. **Setup .htaccess** (untuk Apache)
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

4. **Setup nginx.conf** (untuk Nginx)
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## Environment Variables Setup

Jika ingin menggunakan environment variables untuk Firebase config:

1. **Create `.env` file**
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

2. **Update `src/services/firebase.js`**
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

3. **Setup di platform hosting**
   - Vercel: Project Settings > Environment Variables
   - Netlify: Site Settings > Environment Variables
   - Firebase: File `.env` tidak perlu (config sudah di client)

---

## Post-Deployment Checklist

✅ Test semua fitur (login, CRUD operations)
✅ Test di berbagai device & browser
✅ Cek Firebase Security Rules
✅ Setup custom domain (optional)
✅ Enable Firebase Authentication email verification
✅ Setup backup untuk Firestore
✅ Monitor Firebase usage (Firestore reads/writes)
✅ Setup error monitoring (optional: Sentry)

---

## Custom Domain Setup

### Vercel
1. Project Settings > Domains
2. Tambahkan domain Anda
3. Update DNS records sesuai instruksi

### Netlify
1. Domain Settings > Custom Domains
2. Tambahkan domain
3. Update DNS records

### Firebase Hosting
1. Firebase Console > Hosting
2. Add custom domain
3. Verify ownership
4. Update DNS records

---

## Performance Optimization

### Before Deploy

1. **Optimize images**
   - Compress images
   - Use WebP format
   - Lazy load images

2. **Code splitting**
   - Vite already handles this automatically

3. **Bundle analysis**
```bash
npm run build
```

4. **Enable compression**
   - Most platforms enable this by default

### After Deploy

1. Test with Lighthouse
2. Check loading time
3. Monitor Firebase usage
4. Setup caching strategy

---

## Monitoring & Analytics

### Setup Google Analytics (Optional)

1. Buat property di [Google Analytics](https://analytics.google.com)
2. Get Measurement ID
3. Install package:
```bash
npm install react-ga4
```
4. Initialize di `src/main.jsx`

### Monitor Firebase Usage

- Firebase Console > Usage & Billing
- Set budget alerts
- Monitor read/write operations

---

## Troubleshooting

### Build errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm run build -- --force`

### 404 on refresh
- Setup proper routing rules (lihat Option 4)

### Firebase errors
- Check Security Rules
- Verify API keys
- Check browser console

---

**Selamat! Aplikasi Anda sudah online! 🎊**
