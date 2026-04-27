import Link from "next/link";
import type { Article } from "@/lib/queries/articles";
import { ArrowRight } from "lucide-react";

interface NewsCardProps {
  article: Article;
}

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });
}

export default function NewsCard({ article }: NewsCardProps) {
  const href = article.slug ? `/news/${article.slug}` : "#";
  const displayImage = article.ai_image_url || article.image_url;

  return (
    <Link
      href={href}
      className="group block bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-slate-50 to-green-50 relative overflow-hidden">
        {displayImage ? (
          <img
            src={displayImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-slate-200 text-sm font-medium">
              LatestEV News
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-semibold text-green-600 uppercase tracking-wider">
            {article.category}
          </span>
          <span className="text-slate-200">|</span>
          <span className="text-[11px] text-slate-400">
            {article.published_at
              ? timeAgo(article.published_at)
              : timeAgo(article.created_at)}
          </span>
        </div>
        <h3 className="text-[15px] font-bold text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">
          {article.title}
        </h3>
        {article.summary && (
          <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-3">
            {article.summary}
          </p>
        )}
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 group-hover:gap-2 transition-all">
          Read more
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
  );
}
