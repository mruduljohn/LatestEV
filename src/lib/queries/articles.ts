import { createClient } from "@/lib/supabase/client";

export interface Article {
  id: string;
  slug: string | null;
  title: string;
  summary: string | null;
  content: string | null;
  source_url: string;
  source_name: string | null;
  image_url: string | null;
  ai_image_url: string | null;
  category: string;
  published_at: string | null;
  created_at: string;
}

export async function getArticles(limit = 20): Promise<Article[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data as Article[];
}

export async function getArticlesByCategory(
  category: string,
  limit = 20
): Promise<Article[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("category", category)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data as Article[];
}

export async function getArticleBySlug(
  slug: string
): Promise<Article | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data as Article;
}
