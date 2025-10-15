-- =====================================================
-- SQL untuk Menghapus Seluruh Tabel dan Data
-- Jalankan di SQL Editor Supabase
-- =====================================================

-- PERINGATAN: Script ini akan menghapus SEMUA data!
-- Pastikan Anda sudah backup jika diperlukan

-- 1. Drop Table Photos (harus duluan karena ada foreign key ke projects)
DROP TABLE IF EXISTS photos CASCADE;

-- 2. Drop Table Projects
DROP TABLE IF EXISTS projects CASCADE;

-- 3. Hapus semua file di Storage Bucket 'photos'
-- (Ini harus dilakukan manual di Supabase Dashboard > Storage > photos)
-- Atau gunakan script berikut jika ingin menghapus bucket sepenuhnya:

-- Drop Storage Policies
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload" ON storage.objects;

-- CATATAN: Untuk menghapus bucket 'photos' dan semua isinya:
-- Tidak bisa dilakukan via SQL, harus manual di Dashboard:
-- 1. Buka Storage di Supabase Dashboard
-- 2. Pilih bucket 'photos'
-- 3. Klik icon titik tiga (...)
-- 4. Pilih "Delete bucket"

-- =====================================================
-- ATAU - Jika ingin reset/clear data saja (tidak drop table)
-- =====================================================

-- Hapus semua data dari photos
-- DELETE FROM photos;

-- Hapus semua data dari projects
-- DELETE FROM projects;

-- Reset auto-increment (jika ada)
-- ALTER SEQUENCE photos_id_seq RESTART WITH 1;
-- ALTER SEQUENCE projects_id_seq RESTART WITH 1;

-- =====================================================
-- Verifikasi: Check apakah tables sudah terhapus
-- =====================================================

-- Cek list tables yang masih ada
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_type = 'BASE TABLE';
