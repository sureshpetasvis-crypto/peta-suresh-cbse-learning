
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://fjeutidhbqnligkxhtrs.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_bjGTgvjqu5qCHcd8B3MMJg_Z6YXXD7o";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
