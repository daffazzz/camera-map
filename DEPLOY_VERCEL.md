# 🚀 Deploy Camera Map ke Vercel

Panduan lengkap untuk deploy aplikasi Camera Map ke Vercel.

## 📋 Prasyarat

1. **Akun Vercel** - Daftar di [vercel.com](https://vercel.com)
2. **Akun GitHub** (opsional tapi direkomendasikan)
3. **Supabase Database** - Sudah setup (lihat SETUP_SUPABASE.md)
4. **Weather API Key** - Dari OpenWeatherMap

## 🔧 Persiapan Sebelum Deploy

### 1. Setup Config File

Pastikan file `config.js` Anda sudah terisi dengan kredensial yang benar:

```bash
# Copy template
cp config.example.js config.js

# Edit config.js dan isi dengan kredensial Anda
```

**PENTING**: Jangan commit `config.js` ke Git! File ini sudah ada di `.gitignore`.

### 2. Verifikasi File-File Penting

Pastikan file-file berikut ada:

- ✅ `index.html`
- ✅ `style.css`
- ✅ `app.js`
- ✅ `config.js` (dengan kredensial terisi)
- ✅ `vercel.json`
- ✅ `.gitignore`

## 🌐 Metode Deploy

### **Metode 1: Deploy via GitHub (Recommended)**

#### Langkah 1: Push ke GitHub

```bash
# Initialize Git (jika belum)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Camera Map"

# Add remote repository (ganti dengan repo Anda)
git remote add origin https://github.com/username/camera-map.git

# Push
git push -u origin main
```

#### Langkah 2: Connect ke Vercel

1. Login ke [Vercel Dashboard](https://vercel.com/dashboard)
2. Klik **"Add New"** > **"Project"**
3. Import repository GitHub Anda
4. **Configure Project:**
   - Framework Preset: **Other**
   - Build Command: (kosongkan)
   - Output Directory: (kosongkan)
5. Klik **"Deploy"**

#### Langkah 3: Add Environment Variables di Vercel

⚠️ **SANGAT PENTING untuk keamanan!**

1. Buka project di Vercel Dashboard
2. Go to **Settings** > **Environment Variables**
3. Tambahkan variable berikut:

```
SUPABASE_URL = your_supabase_url
SUPABASE_ANON_KEY = your_supabase_anon_key
WEATHER_API_KEY = your_weather_api_key
```

4. Klik **Save**
5. **Redeploy** project untuk apply environment variables

---

### **Metode 2: Deploy via Vercel CLI**

#### Langkah 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Langkah 2: Login

```bash
vercel login
```

#### Langkah 3: Deploy

```bash
# Di folder project
vercel

# Ikuti prompts:
# - Set up and deploy? Yes
# - Which scope? (pilih account Anda)
# - Link to existing project? No
# - What's your project's name? camera-map
# - In which directory is your code located? ./
```

#### Langkah 4: Set Environment Variables

```bash
vercel env add SUPABASE_URL
# Paste value dan tekan Enter

vercel env add SUPABASE_ANON_KEY
# Paste value dan tekan Enter

vercel env add WEATHER_API_KEY
# Paste value dan tekan Enter
```

#### Langkah 5: Deploy Production

```bash
vercel --prod
```

---

### **Metode 3: Deploy via Vercel Web (Drag & Drop)**

#### Langkah 1: Prepare Files

1. Pastikan `config.js` sudah terisi dengan kredensial
2. Zip semua file kecuali:
   - `.git/`
   - `node_modules/`
   - `.env`

#### Langkah 2: Upload

1. Login ke [Vercel Dashboard](https://vercel.com/dashboard)
2. Klik **"Add New"** > **"Project"**
3. Pilih tab **"Deploy"**
4. Drag & drop folder atau file zip Anda

⚠️ **Catatan**: Metode ini akan expose API keys di source code. Gunakan environment variables untuk production!

---

## 🔒 Keamanan - Environment Variables (Recommended)

Untuk production, gunakan environment variables daripada hardcode di `config.js`:

### Update config.js untuk Vercel:

```javascript
// config.js
const SUPABASE_URL = process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';
const WEATHER_API_KEY = process.env.WEATHER_API_KEY || 'YOUR_WEATHER_API_KEY';
```

⚠️ **Namun**, karena ini adalah client-side app, environment variables di Vercel hanya work di build time, bukan runtime. Untuk aplikasi static seperti ini:

**Solusi Terbaik:**
1. Gunakan Supabase RLS (Row Level Security) untuk protect database
2. Aktifkan domain restrictions di Supabase Dashboard
3. Set CORS policy yang strict

---

## ✅ Verifikasi Deployment

Setelah deploy sukses:

1. **Test Camera Access**
   - Buka URL production
   - Allow camera & location permissions
   - HTTPS required untuk camera API!

2. **Test Supabase Connection**
   - Create project baru
   - Ambil foto
   - Cek apakah foto muncul di map

3. **Test Weather API**
   - Cek apakah suhu & cuaca muncul di camera overlay

4. **Test Download**
   - Ambil foto
   - Klik foto di map
   - Test download button

---

## 🔧 Troubleshooting

### Camera tidak berfungsi

**Penyebab**: Browser memerlukan HTTPS untuk camera API

**Solusi**:
- Vercel otomatis provide HTTPS ✅
- Pastikan akses melalui URL vercel.app (bukan localhost)

### Foto tidak tersimpan

**Penyebab**: Supabase credentials salah atau RLS policy terlalu strict

**Solusi**:
```sql
-- Cek policy di Supabase SQL Editor
SELECT * FROM pg_policies WHERE tablename = 'photos';
```

### Weather tidak muncul

**Penyebab**: API key invalid atau rate limit exceeded

**Solusi**:
- Cek API key di OpenWeatherMap dashboard
- Free tier limit: 60 calls/minute
- Verifikasi API key aktif (perlu aktivasi email)

### Supabase CORS Error

**Solusi**:
1. Buka Supabase Dashboard > **Authentication** > **URL Configuration**
2. Tambahkan Vercel URL ke **Site URL** dan **Redirect URLs**:
   ```
   https://your-app.vercel.app
   ```

---

## 🌍 Custom Domain (Opsional)

### Setup Custom Domain:

1. Buka Vercel Dashboard > Project Settings > **Domains**
2. Klik **"Add"**
3. Masukkan domain Anda (contoh: `camera.yourdomain.com`)
4. Update DNS records sesuai instruksi Vercel:
   ```
   Type: CNAME
   Name: camera (or @)
   Value: cname.vercel-dns.com
   ```
5. Wait for DNS propagation (5-60 menit)

---

## 📊 Monitoring

### Vercel Analytics

Enable di **Project Settings** > **Analytics**:
- Page views
- Unique visitors
- Performance metrics

### Supabase Dashboard

Monitor di Supabase:
- Database queries
- Storage usage
- API calls

---

## 🔄 Update Aplikasi

### Via GitHub (Auto Deploy):

```bash
# Make changes
git add .
git commit -m "Update feature"
git push

# Vercel akan auto-deploy! ✅
```

### Via CLI:

```bash
vercel --prod
```

---

## 💰 Biaya

### Vercel:
- **Hobby (Free)**:
  - ✅ Unlimited projects
  - ✅ 100GB bandwidth/month
  - ✅ Custom domains
  - ✅ HTTPS

### Supabase:
- **Free Tier**:
  - ✅ 500MB database
  - ✅ 1GB file storage
  - ✅ 50,000 monthly active users

### OpenWeatherMap:
- **Free Tier**:
  - ✅ 60 calls/minute
  - ✅ 1,000,000 calls/month

---

## 📞 Support

Jika ada masalah:

1. Check Vercel deployment logs
2. Check browser console untuk errors
3. Check Supabase logs
4. Buka issue di repository

---

## 🎉 Deployment Checklist

Sebelum deploy, pastikan:

- ✅ Supabase database & storage sudah setup
- ✅ RLS policies sudah dikonfigurasi
- ✅ Weather API key valid
- ✅ config.js terisi dengan kredensial
- ✅ Testing di localhost berhasil
- ✅ File sensitif sudah di .gitignore
- ✅ vercel.json sudah ada

**Ready to deploy!** 🚀

---

## 📝 Post-Deployment

Setelah deploy:

1. ✅ Update README.md dengan URL production
2. ✅ Test semua fitur di production
3. ✅ Share link dengan team
4. ✅ Setup monitoring
5. ✅ Backup database secara berkala

**Congratulations! Your app is live!** 🎊
