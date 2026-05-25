const SUPABASE_URL = "https://pjomqtftjwosxhbedbws.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqb21xdGZ0andvc3hoYmVkYndzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2NDg1MjIsImV4cCI6MjA5NTIyNDUyMn0.CWjDg6X14bJWZBvH_plvThOiVnDtRfd4PgAymVEC5zI";

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);