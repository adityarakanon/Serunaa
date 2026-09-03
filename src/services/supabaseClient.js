import { createClient } from '@supabase/supabase-js';

const FALLBACK_URL = 'https://mrkdomaklylddpuhzzlp.supabase.co';
const FALLBACK_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ya2RvbWFrbHlsZGRwdWh6emxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3MjM4OTgsImV4cCI6MjEwMTI5OTg5OH0.Wbn8_Sz2jAonanGHD3DbHfyBjIVgB8LHMoYzKcm4XKY';

const envUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const envKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const isValidUrl = (url) => {
  return typeof url === 'string' &&
    url.startsWith('https://') &&
    !url.includes('[SENSITIVE]') &&
    !url.includes('your-project-id');
};

const isValidKey = (key) => {
  return typeof key === 'string' &&
    key.length > 20 &&
    !key.includes('[SENSITIVE]') &&
    !key.includes('your-anon-key');
};

const supabaseUrl = isValidUrl(envUrl) ? envUrl : FALLBACK_URL;
const supabaseAnonKey = isValidKey(envKey) ? envKey : FALLBACK_KEY;

export const isSupabaseConfigured = Boolean(
  isValidUrl(supabaseUrl) && isValidKey(supabaseAnonKey)
);

let client = null;
if (isSupabaseConfigured) {
  try {
    client = createClient(supabaseUrl, supabaseAnonKey);
  } catch (err) {
    console.warn('Failed to initialize Supabase client:', err);
    client = null;
  }
}

export const supabase = client;

