"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import {
  Car,
  Newspaper,
  Clock,
  RefreshCw,
  Trash2,
  Zap,
  Search,
} from "lucide-react";
import VehicleDetail from "./vehicle-detail";
import ArticleDetail from "./article-detail";

type Tab = "vehicles" | "articles" | "cron";

interface VehicleRow {
  id: string;
  slug: string;
  brand: string;
  model: string;
  variant: string | null;
  ex_showroom_price_lakhs: number | null;
  is_available: boolean;
  image_url: string | null;
}

interface ArticleRow {
  id: string;
  title: string;
  slug: string | null;
  source_name: string | null;
  category: string;
  published_at: string | null;
  created_at: string;
  source_url: string;
  image_url: string | null;
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("vehicles");
  const [vehicles, setVehicles] = useState<VehicleRow[]>([]);
  const [articles, setArticles] = useState<ArticleRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState("");
  const [cronSchedule, setCronSchedule] = useState("30 0 * * *");
  const [cronInput, setCronInput] = useState("30 0 * * *");
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [vehicleDetail, setVehicleDetail] = useState<Record<string, unknown> | null>(null);
  const [vehicleSearch, setVehicleSearch] = useState("");
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [articleDetail, setArticleDetail] = useState<Record<string, unknown> | null>(null);
  const [articleSearch, setArticleSearch] = useState("");
  const [stats, setStats] = useState({ vehicles: 0, articles: 0 });

  const supabaseRef = useRef(createClient());
  const supabase = supabaseRef.current;

  const showMsg = (msg: string) => {
    setActionMsg(msg);
    setTimeout(() => setActionMsg(""), 4000);
  };

  const fetchStats = useCallback(async () => {
    const [{ count: vc }, { count: ac }] = await Promise.all([
      supabase.from("vehicles").select("*", { count: "exact", head: true }),
      supabase.from("articles").select("*", { count: "exact", head: true }),
    ]);
    setStats({ vehicles: vc ?? 0, articles: ac ?? 0 });
  }, []);

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("vehicles")
      .select("id, slug, brand, model, variant, ex_showroom_price_lakhs, is_available, image_url")
      .order("brand");
    setVehicles((data as VehicleRow[]) ?? []);
    setLoading(false);
  }, []);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("articles")
      .select("id, title, slug, source_name, category, published_at, created_at, source_url, image_url")
      .order("published_at", { ascending: false })
      .limit(100);
    setArticles((data as ArticleRow[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    if (tab === "vehicles") fetchVehicles();
    if (tab === "articles") fetchArticles();
  }, [tab, fetchVehicles, fetchArticles]);

  const selectVehicle = async (id: string) => {
    setSelectedVehicleId(id);
    const { data } = await supabase.from("vehicles").select("*").eq("id", id).single();
    setVehicleDetail(data as Record<string, unknown>);
  };

  const selectArticle = async (id: string) => {
    setSelectedArticleId(id);
    const { data } = await supabase.from("articles").select("*").eq("id", id).single();
    setArticleDetail(data as Record<string, unknown>);
  };

  const toggleVehicleAvailability = async (id: string, current: boolean) => {
    await supabase.from("vehicles").update({ is_available: !current }).eq("id", id);
    showMsg(`Vehicle ${!current ? "enabled" : "disabled"}`);
    fetchVehicles();
    if (selectedVehicleId === id) selectVehicle(id);
    fetchStats();
  };

  const deleteArticle = async (id: string) => {
    await supabase.from("articles").delete().eq("id", id);
    showMsg("Article deleted");
    fetchArticles();
    fetchStats();
  };

  const deleteAllArticles = async () => {
    if (!confirm("Delete ALL articles? This cannot be undone.")) return;
    await supabase.from("articles").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    showMsg("All articles deleted");
    fetchArticles();
    fetchStats();
  };

  const triggerFetchNews = async () => {
    setLoading(true);
    showMsg("Triggering fetch-news...");
    try {
      const res = await fetch(
        "https://hnritdbaszesqqxmbvvv.supabase.co/functions/v1/fetch-news",
        { method: "POST" }
      );
      const data = await res.json();
      showMsg(`Found ${data.found ?? 0}, inserted ${data.inserted ?? 0} articles`);
      if (tab === "articles") fetchArticles();
      fetchStats();
    } catch {
      showMsg("Error triggering function");
    }
    setLoading(false);
  };

  const updateCronSchedule = async () => {
    setCronSchedule(cronInput);
    showMsg(`Cron updated to: ${cronInput}. Persist via SQL: SELECT cron.alter_job(1, schedule := '${cronInput}');`);
  };

  const cronPresets = [
    { label: "Every 6 hours", value: "0 */6 * * *" },
    { label: "Daily 6AM IST", value: "30 0 * * *" },
    { label: "Daily 12PM IST", value: "30 6 * * *" },
    { label: "Every 12 hours", value: "0 */12 * * *" },
    { label: "Twice daily (6AM & 6PM IST)", value: "30 0,12 * * *" },
  ];

  const filteredVehicles = vehicles.filter((v) => {
    if (!vehicleSearch) return true;
    const term = vehicleSearch.toLowerCase();
    return (
      v.brand.toLowerCase().includes(term) ||
      v.model.toLowerCase().includes(term) ||
      (v.variant && v.variant.toLowerCase().includes(term))
    );
  });

  const filteredArticles = articles.filter((a) => {
    if (!articleSearch) return true;
    const term = articleSearch.toLowerCase();
    return (
      a.title.toLowerCase().includes(term) ||
      (a.source_name && a.source_name.toLowerCase().includes(term)) ||
      a.category.toLowerCase().includes(term)
    );
  });

  function formatDate(d: string | null) {
    if (!d) return "—";
    return new Date(d).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top bar */}
      <div className="shrink-0 border-b border-slate-800 bg-slate-900/50 backdrop-blur">
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <Zap className="w-4 h-4 text-green-500" />
              <span className="text-sm font-bold tracking-tight">LatestEV</span>
            </div>
            {/* Tabs */}
            <div className="flex gap-0.5 bg-slate-800/50 rounded-lg p-0.5">
              {[
                { id: "vehicles" as Tab, label: "Vehicles", icon: Car },
                { id: "articles" as Tab, label: "Articles", icon: Newspaper },
                { id: "cron" as Tab, label: "Cron", icon: Clock },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                    tab === t.id
                      ? "bg-slate-700 text-white"
                      : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  <t.icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {actionMsg && (
              <span className="text-xs text-green-400 font-medium animate-pulse">
                {actionMsg}
              </span>
            )}
            <div className="flex gap-3 text-xs text-slate-500">
              <span>{stats.vehicles} vehicles</span>
              <span>{stats.articles} articles</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {/* ==================== VEHICLES TAB ==================== */}
        {tab === "vehicles" && (
          <div className="h-full flex">
            {/* Left: Vehicle list (1/3) */}
            <div className="w-80 xl:w-96 shrink-0 border-r border-slate-800 flex flex-col bg-slate-900/30">
              {/* Search + refresh */}
              <div className="p-3 border-b border-slate-800/50 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-1.5">
                    <Search className="w-3.5 h-3.5 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search vehicles..."
                      value={vehicleSearch}
                      onChange={(e) => setVehicleSearch(e.target.value)}
                      className="bg-transparent text-xs text-slate-200 placeholder:text-slate-600 outline-none flex-1"
                    />
                  </div>
                  <button
                    onClick={fetchVehicles}
                    disabled={loading}
                    className="p-1.5 text-slate-500 hover:text-slate-300 transition-colors"
                    title="Refresh"
                  >
                    <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
                  </button>
                </div>
              </div>

              {/* Vehicle list */}
              <div className="flex-1 overflow-y-auto">
                {filteredVehicles.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => selectVehicle(v.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 text-left border-b border-slate-800/30 transition-colors",
                      selectedVehicleId === v.id
                        ? "bg-green-500/5 border-l-2 border-l-green-500"
                        : "hover:bg-slate-800/30 border-l-2 border-l-transparent"
                    )}
                  >
                    {/* Thumbnail */}
                    <div className="w-14 h-10 shrink-0 rounded-lg bg-slate-800 flex items-center justify-center overflow-hidden">
                      {v.image_url ? (
                        <img
                          src={v.image_url}
                          alt=""
                          className="w-full h-full object-contain p-0.5"
                        />
                      ) : (
                        <Car className="w-4 h-4 text-slate-700" />
                      )}
                    </div>
                    {/* Info */}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-200 truncate">
                        {v.brand} {v.model}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {v.variant || "Base"} {v.ex_showroom_price_lakhs ? `\u2022 \u20B9${v.ex_showroom_price_lakhs}L` : ""}
                      </p>
                    </div>
                    {/* Status dot */}
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full shrink-0",
                        v.is_available ? "bg-green-500" : "bg-red-500"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Vehicle detail (2/3) */}
            <div className="flex-1 overflow-y-auto">
              {vehicleDetail && selectedVehicleId ? (
                <div className="p-6">
                  {/* Hero image + quick info */}
                  <div className="relative mb-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 overflow-hidden">
                    <div className="flex flex-col lg:flex-row items-center gap-6 p-6">
                      {/* Car image */}
                      <div className="w-full lg:w-1/2 h-52 flex items-center justify-center">
                        {vehicleDetail.image_url ? (
                          <img
                            src={String(vehicleDetail.image_url)}
                            alt={`${vehicleDetail.brand} ${vehicleDetail.model}`}
                            className="max-h-48 w-auto object-contain drop-shadow-2xl"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-slate-600">
                            <Car className="w-16 h-16" />
                            <span className="text-xs">No image</span>
                          </div>
                        )}
                      </div>
                      {/* Quick info */}
                      <div className="w-full lg:w-1/2 space-y-3">
                        <div>
                          <p className="text-2xl font-black tracking-tight text-white">
                            {String(vehicleDetail.brand)} {String(vehicleDetail.model)}
                          </p>
                          {Boolean(vehicleDetail.variant) && (
                            <p className="text-sm text-slate-400 mt-0.5">{String(vehicleDetail.variant)}</p>
                          )}
                        </div>
                        {Boolean(vehicleDetail.ex_showroom_price_lakhs) && (
                          <p className="text-xl font-bold text-green-400">
                            {"\u20B9"}{String(vehicleDetail.ex_showroom_price_lakhs)} Lakh
                          </p>
                        )}
                        <div className="flex flex-wrap gap-2">
                          {Boolean(vehicleDetail.battery_capacity_kwh) && (
                            <span className="px-2.5 py-1 rounded-full bg-slate-700/50 text-xs font-medium text-slate-300">
                              {String(vehicleDetail.battery_capacity_kwh)} kWh
                            </span>
                          )}
                          {Boolean(vehicleDetail.claimed_range_km) && (
                            <span className="px-2.5 py-1 rounded-full bg-slate-700/50 text-xs font-medium text-slate-300">
                              {String(vehicleDetail.claimed_range_km)} km range
                            </span>
                          )}
                          {Boolean(vehicleDetail.power_bhp) && (
                            <span className="px-2.5 py-1 rounded-full bg-slate-700/50 text-xs font-medium text-slate-300">
                              {String(vehicleDetail.power_bhp)} bhp
                            </span>
                          )}
                          {Boolean(vehicleDetail.top_speed_kmph) && (
                            <span className="px-2.5 py-1 rounded-full bg-slate-700/50 text-xs font-medium text-slate-300">
                              {String(vehicleDetail.top_speed_kmph)} km/h
                            </span>
                          )}
                          {Boolean(vehicleDetail.zero_to_hundred) && (
                            <span className="px-2.5 py-1 rounded-full bg-slate-700/50 text-xs font-medium text-slate-300">
                              0-100 in {String(vehicleDetail.zero_to_hundred)}s
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 pt-1">
                          <button
                            onClick={() =>
                              toggleVehicleAvailability(
                                selectedVehicleId,
                                Boolean(vehicleDetail.is_available)
                              )
                            }
                            className={cn(
                              "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                              vehicleDetail.is_available
                                ? "bg-green-500/15 text-green-400 hover:bg-green-500/25"
                                : "bg-red-500/15 text-red-400 hover:bg-red-500/25"
                            )}
                          >
                            {vehicleDetail.is_available ? "Active" : "Inactive"}
                          </button>
                          <span className="text-[11px] text-slate-600 font-mono">
                            {String(vehicleDetail.slug)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Editable bento detail */}
                  <VehicleDetail
                    key={selectedVehicleId}
                    data={vehicleDetail}
                    onSave={async (updates) => {
                      await supabase
                        .from("vehicles")
                        .update(updates)
                        .eq("id", selectedVehicleId);
                      showMsg("Vehicle updated");
                      const { data: fresh } = await supabase
                        .from("vehicles")
                        .select("*")
                        .eq("id", selectedVehicleId)
                        .single();
                      setVehicleDetail(fresh as Record<string, unknown>);
                      fetchVehicles();
                    }}
                  />
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-600">
                  <Car className="w-12 h-12 mb-3" />
                  <p className="text-sm font-medium">Select a vehicle</p>
                  <p className="text-xs text-slate-700 mt-1">
                    Choose from the list to view and edit specs
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== ARTICLES TAB ==================== */}
        {tab === "articles" && (
          <div className="h-full flex">
            {/* Left: Article list (1/3) */}
            <div className="w-80 xl:w-96 shrink-0 border-r border-slate-800 flex flex-col bg-slate-900/30">
              {/* Search + actions */}
              <div className="p-3 border-b border-slate-800/50 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-1.5">
                    <Search className="w-3.5 h-3.5 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search articles..."
                      value={articleSearch}
                      onChange={(e) => setArticleSearch(e.target.value)}
                      className="bg-transparent text-xs text-slate-200 placeholder:text-slate-600 outline-none flex-1"
                    />
                  </div>
                  <button
                    onClick={fetchArticles}
                    disabled={loading}
                    className="p-1.5 text-slate-500 hover:text-slate-300 transition-colors"
                    title="Refresh"
                  >
                    <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
                  </button>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={triggerFetchNews}
                    disabled={loading}
                    className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 text-[11px] font-medium bg-green-600 text-white rounded-lg hover:bg-green-500 transition-colors"
                  >
                    <Zap className="w-3 h-3" />
                    Fetch News
                  </button>
                  <button
                    onClick={deleteAllArticles}
                    className="flex items-center justify-center gap-1.5 px-2 py-1.5 text-[11px] font-medium bg-red-900/50 text-red-400 rounded-lg hover:bg-red-900/80 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                    Clear
                  </button>
                </div>
              </div>

              {/* Article list */}
              <div className="flex-1 overflow-y-auto">
                {filteredArticles.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-slate-600">
                    <Newspaper className="w-6 h-6 mb-2" />
                    <p className="text-xs">No articles</p>
                  </div>
                ) : (
                  filteredArticles.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => selectArticle(a.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 text-left border-b border-slate-800/30 transition-colors",
                        selectedArticleId === a.id
                          ? "bg-green-500/5 border-l-2 border-l-green-500"
                          : "hover:bg-slate-800/30 border-l-2 border-l-transparent"
                      )}
                    >
                      {/* Thumbnail */}
                      <div className="w-14 h-10 shrink-0 rounded-lg bg-slate-800 flex items-center justify-center overflow-hidden">
                        {a.image_url ? (
                          <img src={a.image_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <Newspaper className="w-4 h-4 text-slate-700" />
                        )}
                      </div>
                      {/* Info */}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-200 line-clamp-1">
                          {a.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className={cn(
                              "text-[10px] font-semibold uppercase",
                              a.category === "launch" && "text-blue-400",
                              a.category === "policy" && "text-amber-400",
                              a.category === "technology" && "text-purple-400",
                              a.category === "industry" && "text-slate-500"
                            )}
                          >
                            {a.category}
                          </span>
                          <span className="text-[10px] text-slate-600">
                            {a.source_name || ""}
                          </span>
                          <span className="text-[10px] text-slate-700">
                            {formatDate(a.published_at)}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Right: Article detail (2/3) */}
            <div className="flex-1 overflow-y-auto">
              {articleDetail && selectedArticleId ? (
                <div className="p-6">
                  <ArticleDetail
                    key={selectedArticleId}
                    data={articleDetail}
                    onSave={async (updates) => {
                      await supabase
                        .from("articles")
                        .update(updates)
                        .eq("id", selectedArticleId);
                      showMsg("Article updated");
                      const { data: fresh } = await supabase
                        .from("articles")
                        .select("*")
                        .eq("id", selectedArticleId)
                        .single();
                      setArticleDetail(fresh as Record<string, unknown>);
                      fetchArticles();
                    }}
                  />

                  {/* Delete button at bottom */}
                  <div className="mt-6 pt-4 border-t border-slate-800">
                    <button
                      onClick={async () => {
                        if (!confirm("Delete this article?")) return;
                        await deleteArticle(selectedArticleId);
                        setSelectedArticleId(null);
                        setArticleDetail(null);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-red-900/30 text-red-400 rounded-lg hover:bg-red-900/50 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      Delete Article
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-600">
                  <Newspaper className="w-12 h-12 mb-3" />
                  <p className="text-sm font-medium">Select an article</p>
                  <p className="text-xs text-slate-700 mt-1">
                    Choose from the list to view and edit content
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== CRON TAB ==================== */}
        {tab === "cron" && (
          <div className="h-full overflow-y-auto p-6">
            <div className="max-w-2xl">
              <h2 className="text-lg font-bold mb-6">Cron Jobs & Edge Functions</h2>

              <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 mb-6">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  News Fetch Schedule
                </h3>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">
                      Cron expression (UTC)
                    </label>
                    <input
                      type="text"
                      value={cronInput}
                      onChange={(e) => setCronInput(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-slate-200 focus:outline-none focus:border-green-600"
                    />
                  </div>
                  <button
                    onClick={updateCronSchedule}
                    className="mt-5 px-4 py-2 text-sm font-medium bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    Update
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cronPresets.map((p) => (
                    <button
                      key={p.value}
                      onClick={() => setCronInput(p.value)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                        cronInput === p.value
                          ? "bg-green-600/20 text-green-400 border border-green-600/30"
                          : "bg-slate-800 text-slate-500 hover:text-slate-300 border border-slate-700"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 text-xs text-slate-600">
                  Current: <code className="text-slate-400">{cronSchedule}</code>
                  {" "}(Job: fetch-ev-news-daily)
                </div>
              </div>

              <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Edge Functions
                </h3>

                <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-slate-200">fetch-news</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      ET Auto + Autocar India RSS
                    </p>
                  </div>
                  <button
                    onClick={triggerFetchNews}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-500 transition-colors disabled:opacity-50"
                  >
                    <Zap className={cn("w-4 h-4", loading && "animate-pulse")} />
                    Run Now
                  </button>
                </div>

                <div className="mt-4 p-4 bg-slate-800/30 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Endpoint</p>
                  <code className="text-xs text-slate-400 break-all">
                    https://hnritdbaszesqqxmbvvv.supabase.co/functions/v1/fetch-news
                  </code>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
