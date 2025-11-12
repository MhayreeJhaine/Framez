// src/api/supabase.ts
import { createClient } from "@supabase/supabase-js";

// Replace with your Supabase project details
const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
