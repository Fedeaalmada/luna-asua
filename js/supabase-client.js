const SUPABASE_URL = "https://cthvkfsberkxvbrvlpcf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0aHZrZnNiZXJreHZicnZscGNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxNTY2NjEsImV4cCI6MjA5MDczMjY2MX0.3MZNr2v0MCzUPR0zULnIo8sP8jyN8Qgi2yTaBTFb8w0";

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
