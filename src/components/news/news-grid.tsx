import type { Article } from "@/lib/queries/articles";
import NewsCard from "./news-card";

interface NewsGridProps {
  articles: Article[];
}

export default function NewsGrid({ articles }: NewsGridProps) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-50/50 rounded-3xl border border-slate-100">
        <p className="text-slate-500 font-medium">No articles yet</p>
        <p className="text-sm text-slate-400 mt-1">
          Check back soon for the latest EV news
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        <NewsCard key={article.id} article={article} />
      ))}
    </div>
  );
}
