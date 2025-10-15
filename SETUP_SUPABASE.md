# Camera Map - Setup Supabase Database

## Langkah 1: Buat Akun Supabase

1. Kunjungi [https://supabase.com](https://supabase.com)
2. Daftar atau login ke akun Anda
3. Buat project baru

## Langkah 2: Setup Database Tables

Buka SQL Editor di Supabase Dashboard dan jalankan query berikut:

```sql
-- Tabel Projects
CREATE TABLE projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Tabel Photos
CREATE TABLE photos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    thumbnail_url TEXT,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address TEXT,
    weather VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Index untuk performa query
CREATE INDEX idx_photos_project_id ON photos(project_id);
CREATE INDEX idx_photos_created_at ON photos(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

-- Policy untuk public access (untuk demo/testing)
-- CATATAN: Untuk production, sebaiknya gunakan authentication
CREATE POLICY "Enable read access for all users" ON projects
    FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON projects
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable read access for all users" ON photos
    FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON photos
    FOR INSERT WITH CHECK (true);
```

## Langkah 3: Setup Storage Bucket

1. Buka **Storage** di Supabase Dashboard
2. Klik **New Bucket**
3. Buat bucket dengan nama: `photos`
4. Set sebagai **Public bucket** (centang "Public bucket")
5. Klik **Create**

### Setup Storage Policy

Buka SQL Editor dan jalankan:

```sql
-- Policy untuk storage bucket photos
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'photos' );

CREATE POLICY "Public Upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'photos' );
```

## Langkah 4: Dapatkan Credentials

1. Buka **Settings** > **API** di Supabase Dashboard
2. Copy **Project URL** dan **anon/public key**
3. Paste ke file `config.js`:

```javascript
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

## Langkah 5: Setup Weather API

1. Daftar di [OpenWeatherMap](https://openweathermap.org/api)
2. Pilih paket **Free** (gratis)
3. Dapatkan API key dari dashboard
4. Paste ke file `config.js`:

```javascript
const WEATHER_API_KEY = 'your-openweather-api-key';
```

## Langkah 6: Jalankan Aplikasi

Aplikasi ini adalah static web app, bisa dijalankan dengan:

### Opsi 1: Live Server (VS Code)
1. Install extension "Live Server" di VS Code
2. Klik kanan pada `index.html`
3. Pilih "Open with Live Server"

### Opsi 2: Python HTTP Server
```bash
python -m http.server 8000
```
Buka browser: `http://localhost:8000`

### Opsi 3: Node.js HTTP Server
```bash
npx http-server
```

## Catatan Penting

### Keamanan untuk Production:
1. **Aktifkan Authentication**: Gunakan Supabase Auth untuk user login
2. **Update RLS Policies**: Batasi akses hanya untuk authenticated users
3. **Protect API Keys**: Jangan commit API keys ke repository
4. **HTTPS**: Deploy ke hosting yang support HTTPS

### Example RLS Policy dengan Authentication:
```sql
-- Hanya user yang login yang bisa membuat project
CREATE POLICY "Authenticated users can insert" ON projects
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Hanya user yang login yang bisa membuat photos
CREATE POLICY "Authenticated users can insert" ON photos
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
```

## Troubleshooting

### Camera tidak berfungsi:
- Pastikan menggunakan HTTPS (required untuk camera access)
- Berikan permission camera di browser
- Cek console browser untuk error messages

### Photos tidak muncul di map:
- Cek browser console untuk errors
- Pastikan storage bucket "photos" sudah dibuat dan public
- Pastikan RLS policies sudah dijalankan

### Weather tidak muncul:
- Pastikan API key OpenWeatherMap valid
- Free tier memiliki rate limit (60 calls/minute)
- Cek console untuk API errors

## Fitur-Fitur

✅ Map dengan Leaflet.js
✅ Camera dengan time mark overlay
✅ Geolocation (latitude/longitude)
✅ Weather data (temperature, description)
✅ Reverse geocoding (address)
✅ Photo markers di map
✅ Project management
✅ Photo storage di Supabase
✅ Thumbnail generation
✅ Responsive design

## Database Schema Diagram

```
┌─────────────────┐
│    projects     │
├─────────────────┤
│ id (PK)         │
│ name            │
│ description     │
│ created_at      │
│ updated_at      │
└────────┬────────┘
         │
         │ 1:N
         │
┌────────┴────────┐
│     photos      │
├─────────────────┤
│ id (PK)         │
│ project_id (FK) │
│ photo_url       │
│ thumbnail_url   │
│ latitude        │
│ longitude       │
│ address         │
│ weather         │
│ created_at      │
└─────────────────┘
```

## Lisensi

Open source - bebas digunakan dan dimodifikasi.
