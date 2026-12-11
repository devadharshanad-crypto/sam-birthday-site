import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const SCRAPBOOK_BUCKET = 'scrapbook-photos';

export interface SupabaseMessageRow {
  id: string;
  sender_name: string;
  envelope_style: string;
  message_text: string;
  likes: number;
  created_at: string;
}

export interface SupabaseMemoryRow {
  id: string;
  title: string;
  sender_name: string;
  location: string;
  tape_color: string;
  story: string;
  image_url: string;
  likes: number;
  created_at: string;
}

const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || '';
const rawSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || '';

/**
 * Strip `/rest/v1/` if provided so `@supabase/supabase-js` always receives
 * the root project URL (e.g. https://xyz.supabase.co).
 */
export const supabaseUrl = rawSupabaseUrl
  .trim()
  .replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');

export const supabaseAnonKey = rawSupabaseAnonKey.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
