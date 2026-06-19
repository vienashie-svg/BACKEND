const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl) {
  throw new Error("SUPABASE_URL is missing from environment variables.");
}
if (!supabaseServiceRoleKey) {
  throw new Error("SUPABASE_SERVICE_ROLE_KEY is missing from environment variables.");
}
if (!supabaseAnonKey) {
  console.warn("SUPABASE_ANON_KEY is missing — user-scoped queries may fail.");
}

// Admin client: uses the service role key — bypasses Row Level Security.
// Use ONLY for privileged server-side operations (user creation, password reads, etc.)
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

// Standard client: uses the anon key — respects Row Level Security.
// Use for regular data queries after the user is authenticated via JWT.
const supabase = createClient(supabaseUrl, supabaseAnonKey);

module.exports = { supabase, supabaseAdmin };
