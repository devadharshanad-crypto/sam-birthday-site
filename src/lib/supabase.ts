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

export interface SupabaseDeletedItemRow {
  id: string;
  item_type: 'memory' | 'message';
  item_id: string;
  created_at: string;
}

export const isUuid = (value: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

export const getLocalHiddenIds = (storageKey: string): string[] => {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
};

/**
 * Fetch permanently hidden static default IDs from Supabase `deleted_items`,
 * falling back to localStorage if the table is not yet created or offline.
 */
export const fetchDeletedDefaultIds = async (
  itemType: 'memory' | 'message',
  storageKey: string
): Promise<Set<string>> => {
  const localIds = new Set(getLocalHiddenIds(storageKey));
  if (!supabase) return localIds;

  try {
    const { data, error } = await supabase
      .from('deleted_items')
      .select('item_id')
      .eq('item_type', itemType);

    if (error) {
      console.warn(`Could not read deleted_items (${itemType}):`, error.message);
      return localIds;
    }

    const rows = (data || []) as Pick<SupabaseDeletedItemRow, 'item_id'>[];
    const merged = new Set([...rows.map((r) => r.item_id), ...localIds]);
    return merged;
  } catch (err) {
    console.warn(`Failed to fetch deleted_items (${itemType}):`, err);
    return localIds;
  }
};

/**
 * Persist deletion of a static default item from birthdayData.ts into Supabase
 * `deleted_items` so it stays hidden across reloads and devices.
 */
export const markDefaultItemDeleted = async (
  itemType: 'memory' | 'message',
  itemId: string,
  storageKey: string
): Promise<boolean> => {
  const updated = new Set(getLocalHiddenIds(storageKey));
  updated.add(itemId);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...updated]));
  } catch {}

  if (!supabase) return true;

  try {
    const { error } = await supabase
      .from('deleted_items')
      .upsert(
        { item_type: itemType, item_id: itemId },
        { onConflict: 'item_type,item_id', ignoreDuplicates: true }
      );

    if (error) {
      console.error(`Failed to record deleted default (${itemType}:${itemId}):`, error.message);
      alert(
        `Saved locally, but could not sync deletion to Supabase deleted_items: ${error.message}`
      );
      return false;
    }
    return true;
  } catch (err) {
    console.error('Error recording deleted default item:', err);
    return false;
  }
};

/**
 * Clear hidden static defaults for a given type (used when restoring originals).
 */
export const clearDeletedDefaultIds = async (
  itemType: 'memory' | 'message',
  storageKey: string
): Promise<void> => {
  try {
    localStorage.removeItem(storageKey);
  } catch {}

  if (!supabase) return;

  try {
    const { error } = await supabase
      .from('deleted_items')
      .delete()
      .eq('item_type', itemType);

    if (error) {
      console.warn(`Could not clear deleted_items (${itemType}):`, error.message);
    }
  } catch (err) {
    console.warn('Error clearing deleted_items:', err);
  }
};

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
