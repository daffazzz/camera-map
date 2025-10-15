# Setup Vercel Deployment

## Masalah yang Terjadi

Saat deploy ke Vercel, aplikasi tidak berfungsi karena file `config.js` tidak ter-deploy (file ini ada di `.gitignore` untuk keamanan). Tanpa file ini, aplikasi kehilangan API keys dan tidak bisa load maps atau menu proyek.

## Solusi

Sekarang aplikasi menggunakan **environment variables** yang akan di-inject saat build time oleh Vercel.

## Langkah Setup di Vercel

### 1. Buka Vercel Dashboard
- Login ke [Vercel Dashboard](https://vercel.com/dashboard)
- Pilih project **camera-map** Anda

### 2. Tambah Environment Variables
- Klik **Settings** di menu atas
- Klik **Environment Variables** di sidebar kiri
- Tambahkan 3 variable berikut:

#### Variable 1: SUPABASE_URL
- **Key**: `SUPABASE_URL`
- **Value**: URL Supabase project Anda (contoh: `https://dkhblpxugaxynqqiqdbn.supabase.co`)
- **Environment**: Pilih **Production**, **Preview**, dan **Development**

#### Variable 2: SUPABASE_ANON_KEY
- **Key**: `SUPABASE_ANON_KEY`
- **Value**: Supabase Anon Key Anda (contoh: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
- **Environment**: Pilih **Production**, **Preview**, dan **Development**

#### Variable 3: WEATHER_API_KEY
- **Key**: `WEATHER_API_KEY`
- **Value**: OpenWeatherMap API Key Anda (contoh: `0a52ce190d498387affbc489d6359642`)
- **Environment**: Pilih **Production**, **Preview**, dan **Development**

### 3. Mendapatkan API Keys

#### Supabase Keys
1. Login ke [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project Anda
3. Klik **Settings** > **API**
4. Copy **Project URL** untuk `SUPABASE_URL`
5. Copy **anon/public key** untuk `SUPABASE_ANON_KEY`

#### Weather API Key
1. Daftar gratis di [OpenWeatherMap](https://openweathermap.org/api)
2. Login dan buka [API Keys](https://home.openweathermap.org/api_keys)
3. Copy API key Anda

### 4. Commit dan Push Perubahan

```bash
git add .
git commit -m "Fix: Setup environment variables untuk Vercel deployment"
git push
```

### 5. Redeploy (Otomatis)

Setelah push, Vercel akan otomatis:
1. Menjalankan build command: `npm run build`
2. Generate file `config.js` dengan environment variables
3. Deploy aplikasi dengan config yang benar

## Cara Kerja Build Process

1. **Lokal**: Anda menggunakan file `config.js` yang sudah terisi dengan API keys
2. **Vercel**:
   - Build command menjalankan `build-config.js`
   - Script membaca environment variables dari Vercel
   - Generate file `config.js` dengan nilai dari environment variables
   - Aplikasi ter-deploy dengan config yang benar

## Verifikasi Deployment

Setelah deployment selesai:
1. Buka URL Vercel Anda
2. Maps dan menu proyek seharusnya muncul
3. Cek browser console untuk error (F12 > Console)

## Troubleshooting

### Maps Tidak Muncul
- Pastikan semua 3 environment variables sudah diset di Vercel
- Cek Vercel deployment logs untuk error
- Pastikan API keys valid

### Modal Proyek Tidak Muncul
- Cek Supabase connection
- Pastikan `SUPABASE_URL` dan `SUPABASE_ANON_KEY` benar
- Cek apakah tables `projects` dan `photos` sudah dibuat di Supabase

### Build Failed
- Cek Vercel build logs
- Pastikan semua environment variables required sudah diset
- Error "Missing required environment variables" berarti ada variable yang belum diset

### Error "No Output Directory named public"
- Sudah diperbaiki dengan `outputDirectory: "."` di `vercel.json`
- Ini karena aplikasi static site dengan file di root directory, bukan di folder `public`

## File Penting

- `config.template.js` - Template dengan placeholders
- `build-config.js` - Script untuk generate config.js
- `config.js` - **Generated file** (tidak di-commit ke git)
- `.env.example` - Contoh environment variables
- `vercel.json` - Konfigurasi Vercel dengan build command

## Development Lokal

Untuk development lokal, Anda masih bisa menggunakan file `config.js` seperti biasa:
1. File `config.js` Anda yang sudah ada tetap berfungsi untuk development lokal
2. File ini di-ignore oleh git untuk keamanan
3. Vercel akan generate file ini sendiri saat build
