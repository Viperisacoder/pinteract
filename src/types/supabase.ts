// supabase.ts
import { createClient } from '@supabase/supabase-js';

// --------------------
// 1️⃣ Database Types
// --------------------
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          name: string;
          image_url: string;
          created_at: string;
          user_id: string;
        };
        Insert: {
          id?: string;
          name: string;
          image_url: string;
          created_at?: string;
          user_id: string;
        };
        Update: {
          id?: string;
          name?: string;
          image_url?: string;
          created_at?: string;
          user_id?: string;
        };
      };
      pins: {
        Row: {
          id: string;
          project_id: string;
          x: number;
          y: number;
          color: string;
          comment: string;
          reference_image: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          x: number;
          y: number;
          color: string;
          comment: string;
          reference_image?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          x?: number;
          y?: number;
          color?: string;
          comment?: string;
          reference_image?: string | null;
          created_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          name: string;
          avatar_url: string | null;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name: string;
          avatar_url?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          avatar_url?: string | null;
          updated_at?: string;
        };
      };
    };
  };
}

// --------------------
// 2️⃣ Supabase Client
// --------------------
const supabaseUrl = 'https://xbnvsdqnupnjtuqgywrl.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhibnZzZHFudXBuanR1cWd5d3JsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyMzM5MTUsImV4cCI6MjA3MDgwOTkxNX0.5apRf14C_Vi4-_lXvcFvC4w3oVBYIuiyyLH800jW318';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// --------------------
// 3️⃣ Auth Helpers
// --------------------
export const signUp = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({ email, password });

  // Auto sign-in for development if no session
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

export const getSession = async () => {
  return supabase.auth.getSession();
};
