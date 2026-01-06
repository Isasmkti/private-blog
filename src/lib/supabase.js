import { createClient } from '@supabase/supabase-js';

// Ganti dengan URL dan anon key yang ada di proyek Supabase kamu
const supabaseUrl = 'https://bzuwtvijjhhagbwckngc.supabase.co';
const supabaseKey = 'sb_publishable_GjkDB0wz0TBOmPkigxvrbw_t4D4AGA1';

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
