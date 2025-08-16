import { createClient } from '@supabase/supabase-js';

// These would typically be stored in environment variables
// For demo purposes, we're using placeholder values
const supabaseUrl = 'https://xbnvsdqnupnjtuqgywrl.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhibnZzZHFudXBuanR1cWd5d3JsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyMzM5MTUsImV4cCI6MjA3MDgwOTkxNX0.5apRf14C_Vi4-_lXvcFvC4w3oVBYIuiyyLH800jW318';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helpers
export const signUp = async (email: string, password: string) => {
  // For development purposes, we're using email/password auth without email confirmation
  // In production, you would want to enable email confirmation
  const { data, error } = await supabase.auth.signUp({ 
    email, 
    password
  });
  
  // If signup was successful but no session was created (email confirmation required)
  // We'll automatically sign them in for development purposes
  if (data.user && !data.session) {
    console.log('Auto-signing in after signup for development');
    return signIn(email, password);
  }
  
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  return supabase.auth.signInWithPassword({ email, password });
};

export const signOut = async () => {
  return supabase.auth.signOut();
};

export const getCurrentUser = async () => {
  return supabase.auth.getUser();
};

// Session management
export const getSession = async () => {
  return supabase.auth.getSession();
};
