#!/usr/bin/env node

// Build script untuk generate config.js dari environment variables
const fs = require('fs');
const path = require('path');

console.log('🔧 Generating config.js from environment variables...');

// Baca template
const templatePath = path.join(__dirname, 'config.template.js');
let template = fs.readFileSync(templatePath, 'utf8');

// Ambil environment variables
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '';
const WEATHER_API_KEY = process.env.WEATHER_API_KEY || '';

// Validasi
if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !WEATHER_API_KEY) {
    console.error('❌ Error: Missing required environment variables!');
    console.error('Required: SUPABASE_URL, SUPABASE_ANON_KEY, WEATHER_API_KEY');
    process.exit(1);
}

// Replace placeholders
template = template.replace('__SUPABASE_URL__', SUPABASE_URL);
template = template.replace('__SUPABASE_ANON_KEY__', SUPABASE_ANON_KEY);
template = template.replace('__WEATHER_API_KEY__', WEATHER_API_KEY);

// Write config.js
const configPath = path.join(__dirname, 'config.js');
fs.writeFileSync(configPath, template, 'utf8');

console.log('✅ config.js generated successfully!');
console.log(`   - SUPABASE_URL: ${SUPABASE_URL.substring(0, 30)}...`);
console.log(`   - SUPABASE_ANON_KEY: ${SUPABASE_ANON_KEY.substring(0, 20)}...`);
console.log(`   - WEATHER_API_KEY: ${WEATHER_API_KEY.substring(0, 10)}...`);
