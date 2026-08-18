import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mrkdomaklylddpuhzzlp.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ya2RvbWFrbHlsZGRwdWh6emxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3MjM4OTgsImV4cCI6MjEwMTI5OTg5OH0.Wbn8_Sz2jAonanGHD3DbHfyBjIVgB8LHMoYzKcm4XKY';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-project-id')
);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
