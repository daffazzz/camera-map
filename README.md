# 📸 Camera Map - Dokumentasi Foto Berbasis Lokasi

Aplikasi web untuk mendokumentasikan foto proyek dengan informasi lokasi lengkap (GPS, cuaca, alamat) yang otomatis tertempel pada foto.

## 🌟 Fitur Utama

- **🗺️ Map Interface**: Tampilan utama berupa peta interaktif menggunakan Leaflet.js
- **📷 Camera dengan Time Mark**: Kamera dengan overlay informasi real-time
- **📍 Geolocation**: Otomatis menangkap koordinat GPS (latitude/longitude)
- **🌤️ Weather Integration**: Menampilkan suhu dan kondisi cuaca saat foto diambil
- **🏠 Reverse Geocoding**: Mendapatkan alamat lengkap dari koordinat GPS
- **⏰ Timestamp**: Waktu dan tanggal otomatis tertempel pada foto
- **📁 Project Management**: Organisasi foto berdasarkan proyek
- **🗂️ Photo Markers**: Thumbnail foto rectangular ditampilkan di lokasi pengambilan pada map
- **🔗 Marker Clustering**: Foto berdekatan otomatis digabung saat zoom out
- **📥 Download Photo**: Download foto dengan time mark embedded
- **☁️ Cloud Storage**: Semua data tersimpan di Supabase

## 📋 Cara Kerja

1. **Pilih Proyek**: User harus memilih atau membuat proyek terlebih dahulu
2. **Buka Kamera**: Klik tombol kamera untuk mengaktifkan mode kamera
3. **Preview Time Mark**: Lihat informasi lokasi, cuaca, dan waktu secara real-time
4. **Ambil Foto**: Time mark otomatis tertanam di frame foto
5. **Simpan ke Cloud**: Foto tersimpan di Supabase dengan metadata lengkap
6. **Lihat di Map**: Foto muncul sebagai marker di peta pada lokasi pengambilan

## 🚀 Quick Start

### 1. Clone/Download Project

```bash
git clone <repository-url>
cd camera-map
```

### 2. Setup Supabase

Ikuti instruksi lengkap di [SETUP_SUPABASE.md](SETUP_SUPABASE.md)

Ringkasan:
- Buat akun di [Supabase](https://supabase.com)
- Buat project baru
- Jalankan SQL schema untuk membuat tables
- Buat storage bucket bernama `photos`
- Copy credentials ke `config.js`

### 3. Setup Weather API

- Daftar di [OpenWeatherMap](https://openweathermap.org/api) (gratis)
- Dapatkan API key
- Masukkan ke `config.js`

### 4. Konfigurasi

Edit file `config.js`:

```javascript
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
const WEATHER_API_KEY = 'your-openweather-api-key';
```

### 5. Jalankan Aplikasi

#### Menggunakan Live Server (VS Code):
```
1. Install extension "Live Server"
2. Klik kanan index.html
3. Pilih "Open with Live Server"
```

#### Menggunakan Python:
```bash
python -m http.server 8000
```

#### Menggunakan Node.js:
```bash
npx http-server
```

Buka browser: `http://localhost:8000`

## 🚀 Deploy ke Vercel

**Deploy dalam 5 menit!**

Lihat panduan lengkap:
- 📖 **[QUICK_DEPLOY.md](QUICK_DEPLOY.md)** - Quick start deployment
- 📘 **[DEPLOY_VERCEL.md](DEPLOY_VERCEL.md)** - Panduan lengkap & troubleshooting

**Quick Deploy:**
```bash
# 1. Push ke GitHub
git init
git add .
git commit -m "Initial commit"
git push origin main

# 2. Import ke Vercel
# Login vercel.com > New Project > Import dari GitHub

# 3. Deploy!
# Framework: Other > Deploy
```

✅ HTTPS otomatis (required untuk camera)
✅ Auto-deploy saat git push
✅ Free tier sudah cukup

## 📱 Penggunaan

### Membuat Proyek Baru

1. Saat pertama kali membuka aplikasi, modal pemilihan proyek akan muncul
2. Klik "Buat Proyek Baru"
3. Masukkan nama proyek (wajib) dan deskripsi (opsional)
4. Klik "Simpan"

### Mengambil Foto

1. Pastikan proyek sudah dipilih
2. Klik tombol kamera besar di tengah bawah peta
3. Izinkan akses kamera jika diminta browser
4. Lihat preview dengan time mark overlay yang menampilkan:
   - ⏰ Waktu real-time
   - 📅 Tanggal
   - 📍 Alamat lokasi
   - ☁️ Suhu dan cuaca
   - 🧭 Koordinat GPS (lat, long)
5. Klik tombol kamera putih untuk mengambil foto
6. Foto akan tersimpan otomatis dan kembali ke tampilan map
7. Marker foto akan muncul di lokasi pengambilan

### Melihat Foto

1. **Zoom Out**: Foto berdekatan akan bergabung menjadi cluster (angka)
2. **Klik Cluster**: Tampil grid semua foto di lokasi tersebut
3. **Klik Foto di Grid**: Tampil preview detail dengan:
   - Foto full size dengan time mark tertanam
   - Waktu pengambilan
   - Alamat lengkap
   - Koordinat GPS
4. **Download**: Klik tombol download untuk menyimpan foto
5. **Zoom In**: Cluster pecah, foto tampil di posisi masing-masing

### Ganti Proyek

1. Klik tombol exchange di pojok kanan atas
2. Pilih proyek yang diinginkan
3. Map akan menampilkan foto-foto dari proyek tersebut

## 🏗️ Struktur File

```
camera-map/
├── index.html              # HTML utama
├── style.css               # Styling dan responsive design
├── app.js                  # Logika aplikasi utama
├── config.js               # Konfigurasi API keys (jangan commit!)
├── config.example.js       # Template config untuk Git
├── package.json            # Project metadata
├── vercel.json             # Vercel deployment config
├── .gitignore              # Git ignore rules
├── .env.example            # Template environment variables
├── README.md               # Dokumentasi utama
├── SETUP_SUPABASE.md       # Panduan setup database
├── QUICK_DEPLOY.md         # Quick deployment guide
├── DEPLOY_VERCEL.md        # Panduan deploy lengkap
└── cleanup_database.sql    # SQL untuk cleanup database
```

## 🗄️ Database Schema

### Table: `projects`
```sql
- id (UUID, Primary Key)
- name (VARCHAR)
- description (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Table: `photos`
```sql
- id (UUID, Primary Key)
- project_id (UUID, Foreign Key)
- photo_url (TEXT)
- thumbnail_url (TEXT)
- latitude (DECIMAL)
- longitude (DECIMAL)
- address (TEXT)
- weather (VARCHAR)
- created_at (TIMESTAMP)
```

## 🔧 Teknologi yang Digunakan

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Map**: Leaflet.js + Leaflet MarkerCluster
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Hosting**: Vercel (recommended)
- **APIs**:
  - Geolocation API (browser)
  - MediaDevices API (camera)
  - OpenWeatherMap API (cuaca)
  - Nominatim API (reverse geocoding)

## ⚙️ Konfigurasi Lanjutan

### Custom Map Center

Edit `config.js` untuk mengubah posisi awal map:

```javascript
const MAP_CONFIG = {
    defaultCenter: [-6.2088, 106.8456], // [lat, lng]
    defaultZoom: 13,
    maxZoom: 19
};
```

### Camera Settings

Edit di `app.js` function `openCamera()`:

```javascript
videoStream = await navigator.mediaDevices.getUserMedia({
    video: {
        facingMode: 'environment', // 'user' untuk front camera
        width: { ideal: 1920 },
        height: { ideal: 1080 }
    },
    audio: false
});
```

## 🔒 Keamanan

Aplikasi saat ini menggunakan public access untuk demo. Untuk production:

1. **Aktifkan Supabase Authentication**
2. **Update Row Level Security (RLS) policies**
3. **Jangan commit API keys ke repository**
4. **Gunakan environment variables**
5. **Deploy dengan HTTPS**

Lihat [SETUP_SUPABASE.md](SETUP_SUPABASE.md) untuk contoh RLS policies dengan authentication.

## 🐛 Troubleshooting

### Kamera tidak muncul
- Pastikan menggunakan HTTPS atau localhost
- Berikan permission camera di browser
- Cek console browser untuk error

### Foto tidak tersimpan
- Cek Supabase credentials di `config.js`
- Pastikan storage bucket `photos` sudah dibuat dan public
- Lihat console browser untuk error messages

### Weather tidak muncul
- Cek API key OpenWeatherMap
- Free tier limit: 60 calls/minute
- Tunggu beberapa saat jika limit terlampaui

### Lokasi tidak akurat
- Aktifkan GPS di device
- Berikan permission location di browser
- Tunggu beberapa detik untuk GPS lock

## 📝 Lisensi

MIT License - bebas digunakan dan dimodifikasi.

## 🤝 Kontribusi

Pull requests welcome! Untuk perubahan besar, buka issue terlebih dahulu.

## 📞 Support

Jika ada pertanyaan atau masalah, buka issue di repository ini.

---

Dibuat dengan ❤️ menggunakan Supabase dan Leaflet.js
