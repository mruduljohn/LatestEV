"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Article } from "@/lib/queries/articles";

function stripHtmlTags(text: string): string {
  return text
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatReadingTime(content: string | null): string {
  if (!content) return "1 min read";
  const words = content.split(/\s+/).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticle() {
      const supabase = createClient();
      const { data } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .single();
      setArticle(data as Article | null);
      setLoading(false);
    }
    if (slug) fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="inline-block w-6 h-6 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">
          Article not found
        </h1>
        <Link
          href="/news"
          className="text-sm font-medium text-green-600 hover:text-green-700"
        >
          Back to News
        </Link>
      </div>
    );
  }

  const displayImage = article.ai_image_url || article.image_url;

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 lg:py-20">
      {/* Back link */}
      <Link
        href="/news"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-slate-900 transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to News
      </Link>

      {/* Category + meta */}
      <div className="flex items-center gap-3 mb-6">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 text-xs font-semibold text-green-600 uppercase tracking-wider">
          <Tag className="w-3 h-3" />
          {article.category}
        </span>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Clock className="w-3 h-3" />
          {formatReadingTime(article.content)}
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight mb-6">
        {article.title}
      </h1>

      {/* Date + source */}
      <div className="flex items-center gap-3 text-sm text-slate-400 mb-8 pb-8 border-b border-slate-100">
        {article.published_at && (
          <time>{formatDate(article.published_at)}</time>
        )}
        {article.source_name && (
          <>
            <span className="text-slate-200">|</span>
            <span>Source: {article.source_name}</span>
          </>
        )}
      </div>

      {/* Hero image */}
      {displayImage && (
        <div className="mb-10 rounded-2xl overflow-hidden bg-slate-50">
          <img
            src={displayImage}
            alt={article.title}
            className="w-full h-auto object-cover max-h-[480px]"
          />
        </div>
      )}

      {/* Article content */}
      {article.content ? (
        <div className="prose prose-slate max-w-none">
          {stripHtmlTags(article.content)
            .split("\n\n")
            .map((paragraph, i) => {
              const trimmed = paragraph.trim();
              if (!trimmed || trimmed.length < 5) return null;
              return (
                <p
                  key={i}
                  className="text-[16px] leading-relaxed text-slate-600 mb-5"
                >
                  {trimmed}
                </p>
              );
            })}
        </div>
      ) : article.summary ? (
        <p className="text-[16px] leading-relaxed text-slate-600">
          {stripHtmlTags(article.summary)}
        </p>
      ) : (
        <p className="text-sm text-slate-400 italic">
          Content unavailable.
        </p>
      )}

      {/* Bottom nav */}
      <div className="mt-16 pt-8 border-t border-slate-100">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 hover:text-green-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All articles
        </Link>
      </div>
    </article>
  );
}
