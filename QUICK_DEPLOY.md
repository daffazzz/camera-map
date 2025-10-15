# 🚀 Quick Deploy to Vercel

Panduan cepat deploy Camera Map ke Vercel dalam 5 langkah.

## ⚡ Quick Start

### 1️⃣ Setup Config
```bash
# Copy template config
cp config.example.js config.js

# Edit config.js, isi dengan:
# - Supabase URL & Key
# - OpenWeather API Key
```

### 2️⃣ Test Lokal (Opsional)
```bash
# Test dulu di localhost
python -m http.server 8000
# atau
npx http-server
```

### 3️⃣ Push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/camera-map.git
git push -u origin main
```

### 4️⃣ Deploy ke Vercel
1. Login ke [vercel.com](https://vercel.com)
2. **New Project** > Import dari GitHub
3. Select repository: `camera-map`
4. Framework Preset: **Other**
5. **Deploy** 🚀

### 5️⃣ HTTPS = Required!
- ✅ Vercel auto-provide HTTPS
- ✅ Camera API akan langsung work
- ✅ Geolocation akan langsung work

## 🎯 Deploy URL

Setelah deploy, Anda akan dapat URL:
```
https://your-project.vercel.app
```

## 📚 Dokumentasi Lengkap

Lihat [DEPLOY_VERCEL.md](./DEPLOY_VERCEL.md) untuk:
- Setup environment variables
- Custom domain
- Troubleshooting
- Monitoring
- Security best practices

## ✅ Deployment Checklist

Sebelum deploy:
- [ ] Supabase database sudah setup
- [ ] Storage bucket 'photos' sudah dibuat
- [ ] RLS policies sudah dikonfigurasi
- [ ] Weather API key valid
- [ ] config.js sudah terisi
- [ ] Test di localhost berhasil

## 🔒 Security

**PENTING**:
- File `config.js` sudah ada di `.gitignore`
- Jangan commit API keys ke Git
- Untuk production: gunakan Vercel Environment Variables
- Enable Supabase domain restrictions

## 🆘 Troubleshooting

**Camera tidak work?**
- Pastikan akses via HTTPS ✅
- Allow browser permissions

**Foto tidak tersimpan?**
- Cek Supabase credentials
- Cek RLS policies

**Weather tidak muncul?**
- Verifikasi API key aktif
- Free tier: 60 calls/minute limit

## 🎉 That's it!

Deploy hanya butuh 5 menit. Questions? Buka [DEPLOY_VERCEL.md](./DEPLOY_VERCEL.md)
