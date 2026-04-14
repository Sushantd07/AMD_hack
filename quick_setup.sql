-- QUICK SETUP FOR PROTOTYPING (NO AUTH)
-- Use this instead of the regular setup.sql to skip authentication checks

-- 1. Create tables as before
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY, -- Removed references auth.users
  full_name TEXT,
  height NUMERIC,
  weight NUMERIC,
  age INTEGER,
  activity_level TEXT,
  rda_protein_target NUMERIC,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.meal_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID, -- Removed references auth.users
  food_name TEXT,
  image_url TEXT,
  voice_transcript TEXT,
  protein_g NUMERIC,
  calories NUMERIC,
  carbs_g NUMERIC,
  fats_g NUMERIC,
  vibe_check TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. DISABLE RLS for quick prototyping
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.meal_logs DISABLE ROW LEVEL SECURITY;

-- Now anyone can read/write without being logged in.
