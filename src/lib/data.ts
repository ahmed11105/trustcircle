import { supabase, Faith, GameMode, Category, Question } from "./supabase";
import {
  fallbackFaiths,
  fallbackGameModes,
  fallbackCategories,
  fallbackQuestions,
} from "./fallback-data";

export async function getFaiths(): Promise<Faith[]> {
  try {
    const { data, error } = await supabase
      .from("faiths")
      .select("*")
      .order("display_order");
    if (error) throw error;
    return data;
  } catch {
    return fallbackFaiths;
  }
}

export async function getFaith(slug: string): Promise<Faith | null> {
  try {
    const { data, error } = await supabase
      .from("faiths")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .single();
    if (error) throw error;
    return data;
  } catch {
    return fallbackFaiths.find((f) => f.slug === slug && f.is_active) || null;
  }
}

export async function getGameModes(): Promise<GameMode[]> {
  try {
    const { data, error } = await supabase
      .from("game_modes")
      .select("*")
      .order("display_order");
    if (error) throw error;
    return data;
  } catch {
    return fallbackGameModes;
  }
}

export async function getGameMode(slug: string): Promise<GameMode | null> {
  try {
    const { data, error } = await supabase
      .from("game_modes")
      .select("*")
      .eq("slug", slug)
      .single();
    if (error) throw error;
    return data;
  } catch {
    return fallbackGameModes.find((m) => m.slug === slug) || null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("display_order");
    if (error) throw error;
    return data;
  } catch {
    return fallbackCategories;
  }
}

export async function getQuestions(
  faithId: string,
  gameModeId: string,
  categorySlug: string
): Promise<Question[]> {
  try {
    const categories = await getCategories();
    const category = categories.find((c) => c.slug === categorySlug);

    let query = supabase
      .from("questions")
      .select("*")
      .eq("faith_id", faithId)
      .eq("game_mode_id", gameModeId);

    if (categorySlug !== "mixed" && category) {
      query = query.eq("category_id", category.id);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  } catch {
    // Use fallback data
    if (categorySlug === "mixed") {
      return fallbackQuestions.filter(
        (q) => q.faith_id === faithId && q.game_mode_id === gameModeId
      );
    }
    const category = fallbackCategories.find((c) => c.slug === categorySlug);
    if (!category) return [];
    return fallbackQuestions.filter(
      (q) =>
        q.faith_id === faithId &&
        q.game_mode_id === gameModeId &&
        q.category_id === category.id
    );
  }
}
