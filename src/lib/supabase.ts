import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type SiteContent = {
  id: string;
  section: string;
  content: Record<string, any>;
  updated_at: string;
  updated_by: string | null;
};

export type AdminUser = {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
};
