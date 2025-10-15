-- =====================================================
-- SQL untuk Menghapus Database Streaming Movies/Series
-- Jalankan di SQL Editor Supabase
-- =====================================================

-- ⚠️ PERINGATAN KERAS: Script ini akan menghapus SEMUA data!
-- Pastikan Anda sudah backup database jika diperlukan
-- SEMUA data movies, series, users, watchlist akan HILANG PERMANEN!

-- =====================================================
-- DROP ALL TABLES dengan CASCADE
-- =====================================================

-- User-related tables
DROP TABLE IF EXISTS public.watch_history CASCADE;
DROP TABLE IF EXISTS public.watchlist CASCADE;
DROP TABLE IF EXISTS public.user_series CASCADE;
DROP TABLE IF EXISTS public.user_movies CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Movie-related tables
DROP TABLE IF EXISTS public.subtitles CASCADE;
DROP TABLE IF EXISTS public.movie_sources CASCADE;
DROP TABLE IF EXISTS public.movie_source_search_results CASCADE;
DROP TABLE IF EXISTS public.movies CASCADE;

-- Series-related tables
DROP TABLE IF EXISTS public.episodes CASCADE;
DROP TABLE IF EXISTS public.series CASCADE;

-- Trending tables
DROP TABLE IF EXISTS public.trending CASCADE;
DROP TABLE IF EXISTS public.trending_movies CASCADE;
DROP TABLE IF EXISTS public.trending_series CASCADE;

-- Other tables
DROP TABLE IF EXISTS public.genres CASCADE;
DROP TABLE IF EXISTS public.system_settings CASCADE;

-- =====================================================
-- DROP SEQUENCES (jika ada)
-- =====================================================

DROP SEQUENCE IF EXISTS public.movie_source_search_results_id_seq CASCADE;
DROP SEQUENCE IF EXISTS public.movie_sources_id_seq CASCADE;
DROP SEQUENCE IF EXISTS public.system_settings_id_seq CASCADE;
DROP SEQUENCE IF EXISTS public.trending_id_seq CASCADE;

-- =====================================================
-- DROP FUNCTIONS (jika ada custom functions)
-- =====================================================

-- Uncomment jika ada functions yang perlu dihapus
-- DROP FUNCTION IF EXISTS public.function_name() CASCADE;

-- =====================================================
-- DROP STORAGE BUCKETS (Manual di Dashboard)
-- =====================================================

-- Storage buckets tidak bisa dihapus via SQL
-- Harus manual di Supabase Dashboard:
-- 1. Buka Storage
-- 2. Pilih bucket (misalnya: posters, backdrops, thumbnails, etc)
-- 3. Klik titik tiga (...) > Delete bucket

-- =====================================================
-- VERIFIKASI: Cek tabel yang masih tersisa
-- =====================================================

-- Jalankan query ini untuk memastikan semua tabel sudah terhapus
SELECT
    table_name,
    table_type
FROM
    information_schema.tables
WHERE
    table_schema = 'public'
    AND table_type = 'BASE TABLE'
ORDER BY
    table_name;

-- Hasil query di atas harus kosong (no rows) jika semua tabel berhasil dihapus

-- =====================================================
-- OPTIONAL: Cek sequences yang masih ada
-- =====================================================

SELECT
    sequence_name
FROM
    information_schema.sequences
WHERE
    sequence_schema = 'public';

-- =====================================================
-- OPTIONAL: Hapus semua RLS Policies
-- =====================================================

-- Uncomment jika ingin menghapus semua policies
-- DO $$
-- DECLARE
--     pol record;
-- BEGIN
--     FOR pol IN
--         SELECT schemaname, tablename, policyname
--         FROM pg_policies
--         WHERE schemaname = 'public'
--     LOOP
--         EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I',
--                        pol.policyname, pol.schemaname, pol.tablename);
--     END LOOP;
-- END $$;

-- =====================================================
-- NOTES
-- =====================================================

-- Jika ada error "cannot drop table because other objects depend on it":
-- - Gunakan CASCADE pada setiap DROP TABLE
-- - Atau jalankan DROP TABLE untuk child tables terlebih dahulu

-- Jika ingin RESET saja (clear data, keep structure):
-- Gunakan TRUNCATE daripada DROP:
/*
TRUNCATE TABLE public.watch_history CASCADE;
TRUNCATE TABLE public.watchlist CASCADE;
TRUNCATE TABLE public.user_series CASCADE;
TRUNCATE TABLE public.user_movies CASCADE;
TRUNCATE TABLE public.subtitles CASCADE;
TRUNCATE TABLE public.movie_sources CASCADE;
TRUNCATE TABLE public.movie_source_search_results CASCADE;
TRUNCATE TABLE public.episodes CASCADE;
TRUNCATE TABLE public.trending CASCADE;
TRUNCATE TABLE public.trending_movies CASCADE;
TRUNCATE TABLE public.trending_series CASCADE;
TRUNCATE TABLE public.movies CASCADE;
TRUNCATE TABLE public.series CASCADE;
TRUNCATE TABLE public.genres CASCADE;
TRUNCATE TABLE public.system_settings CASCADE;
TRUNCATE TABLE public.profiles CASCADE;
*/
