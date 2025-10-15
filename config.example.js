// Konfigurasi Supabase
// PENTING: Copy file ini menjadi config.js dan isi dengan kredensial Anda
// File config.js tidak akan di-commit ke Git untuk keamanan

const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // Ganti dengan URL Supabase Anda
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Ganti dengan Anon Key Supabase Anda

// Weather API (OpenWeatherMap - gratis)
// Daftar di: https://openweathermap.org/api
const WEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY'; // Ganti dengan API key OpenWeatherMap Anda

// Konfigurasi Map
const MAP_CONFIG = {
    defaultCenter: [-6.2088, 106.8456], // Jakarta, Indonesia - akan diupdate dengan lokasi user
    defaultZoom: 13,
    maxZoom: 19
};
