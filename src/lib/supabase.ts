import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Faith = {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  description: string;
  is_active: boolean;
  display_order: number;
};

export type GameMode = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  instructions: string;
  display_order: number;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  description: string;
  display_order: number;
};

export type Question = {
  id: string;
  faith_id: string;
  game_mode_id: string;
  category_id: string;
  question_text: string;
  option_a: string | null;
  option_b: string | null;
  is_dare: boolean | null;
};
