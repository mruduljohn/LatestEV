"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import NewsGrid from "@/components/news/news-grid";
import type { Article } from "@/lib/queries/articles";

const categories = ["all", "industry", "launch", "policy", "technology"];

export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticles() {
      setLoading(true);
      const supabase = createClient();

      let query = supabase
        .from("articles")
        .select("*")
        .order("published_at", { ascending: false })
        .limit(30);

      if (activeCategory !== "all") {
        query = query.eq("category", activeCategory);
      }

      const { data } = await query;
      setArticles((data as Article[]) ?? []);
      setLoading(false);
    }
    fetchArticles();
  }, [activeCategory]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-4">
          News
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-4">
          Latest EV News
        </h1>
        <p className="text-lg text-slate-500 max-w-lg mx-auto">
          Stay updated with the latest from India&apos;s electric vehicle
          industry. Updated daily.
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex justify-start sm:justify-center gap-2 mb-10 overflow-x-auto pb-2 -mx-6 px-6 sm:mx-0 sm:px-0">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize shrink-0",
              activeCategory === cat
                ? "bg-slate-900 text-white"
                : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
            )}
          >
            {cat === "all" ? "All" : cat}
          </button>
        ))}
      </div>

      {/* Articles */}
      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block w-6 h-6 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400 mt-3">Loading articles...</p>
        </div>
      ) : (
        <NewsGrid articles={articles} />
      )}
    </div>
  );
}
