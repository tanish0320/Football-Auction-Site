import { createBrowserClient } from "@supabase/ssr";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || import.meta.env?.VITE_SUPABASE_URL || "https://hakvhoysrienjajvpghp.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_ML5SvfClIIZmcTB-ELUz0w_LGwJt-EK";

export const createClient = () => {
  if (typeof createBrowserClient === 'function') {
    return createBrowserClient(supabaseUrl, supabaseKey);
  }
  return createSupabaseClient(supabaseUrl, supabaseKey);
};

export const supabase = createSupabaseClient(supabaseUrl, supabaseKey);
