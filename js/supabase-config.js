const SUPABASE_URL = 'https://hhigjqpjdlnxolsaagwi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhoaWdqcXBqZGxueG9sc2FhZ3dpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY0ODA1NjMsImV4cCI6MjEwMjA1NjU2M30.Samk9Ff9wxHyqgrHkIYBq_fy7drOOy7RAf797E8BIsI';

let supabaseClient = null;
if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY && !SUPABASE_URL.includes('YOUR_')) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

window.DreamSupabase = {
  getClient: () => supabaseClient,
  isConfigured: () => !!supabaseClient
};