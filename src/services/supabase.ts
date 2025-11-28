import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// TODO: substitua pelas credenciais do seu projeto Supabase
const SUPABASE_URL = 'https://vbtrqvujwukvtclfriqi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZidHJxdnVqd3VrdnRjbGZyaXFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1NjQ3OTcsImV4cCI6MjA3OTE0MDc5N30.c-NBL2-AvVW7seRSsOsXFYnUPC7fBgVnZB92CXl03Go';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage as any,
    autoRefreshToken: true,
    persistSession: true,
  },
});
