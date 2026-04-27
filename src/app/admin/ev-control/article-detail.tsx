"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Save, X, Pencil, ExternalLink } from "lucide-react";

interface ArticleDetailProps {
  data: Record<string, unknown>;
  onSave: (updates: Record<string, unknown>) => Promise<void>;
}

const CATEGORIES = ["launch", "policy", "technology", "industry"] as const;

export default function ArticleDetail({ data, onSave }: ArticleDetailProps) {
  const [editing, setEditing] = useState(false);
  const [edits, setEdits] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);

  const current = { ...data, ...edits };

  const handleChange = (key: string, val: unknown) => {
    setEdits((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = async () => {
    if (Object.keys(edits).length === 0) {
      setEditing(false);
      return;
    }
    setSaving(true);
    await onSave(edits);
    setSaving(false);
    setEditing(false);
    setEdits({});
  };

  const handleCancel = () => {
    setEditing(false);
    setEdits({});
  };

  const displayImage = (current.ai_image_url || current.image_url) as string | null;

  return (
    <div>
      {/* Hero card */}
      <div className="relative mb-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-6 p-6">
          {/* Image preview */}
          <div className="w-full lg:w-2/5 h-52 rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden">
            {displayImage ? (
              <img
                src={String(displayImage)}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs text-slate-600">No image</span>
            )}
          </div>
          {/* Quick info */}
          <div className="w-full lg:w-3/5 space-y-3">
            <h2 className="text-xl font-black tracking-tight text-white leading-snug">
              {String(current.title || "Untitled")}
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={cn(
                  "px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider",
                  current.category === "launch" && "bg-blue-500/10 text-blue-400",
                  current.category === "policy" && "bg-amber-500/10 text-amber-400",
                  current.category === "technology" && "bg-purple-500/10 text-purple-400",
                  current.category === "industry" && "bg-slate-500/10 text-slate-400"
                )}
              >
                {String(current.category || "industry")}
              </span>
              {Boolean(current.source_name) && (
                <span className="text-xs text-slate-500">
                  {String(current.source_name)}
                </span>
              )}
              {Boolean(current.published_at) && (
                <span className="text-xs text-slate-600">
                  {new Date(String(current.published_at)).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              )}
            </div>
            {Boolean(current.source_url) && (
              <a
                href={String(current.source_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-green-500 hover:text-green-400 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                View source
              </a>
            )}
            <p className="text-xs text-slate-600 font-mono">{String(current.slug || "")}</p>
          </div>
        </div>
      </div>

      {/* Edit toolbar */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
          Article Fields
        </h3>
        <div className="flex items-center gap-2">
          {editing && Object.keys(edits).length > 0 && (
            <span className="text-[11px] text-amber-500/80 mr-1">
              {Object.keys(edits).length} changed
            </span>
          )}
          {editing ? (
            <>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 text-slate-400 rounded-lg hover:bg-slate-700 transition-colors"
              >
                <X className="w-3 h-3" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-green-600 text-white rounded-lg hover:bg-green-500 transition-colors disabled:opacity-50"
              >
                <Save className="w-3 h-3" />
                {saving ? "Saving..." : "Save"}
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 text-slate-400 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <Pencil className="w-3 h-3" />
              Edit
            </button>
          )}
        </div>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        {/* Metadata card */}
        <div className="bg-slate-800/40 rounded-xl border border-slate-700/40 p-4">
          <h4 className="text-[11px] font-semibold text-green-500 uppercase tracking-widest mb-3">
            Metadata
          </h4>
          <div className="space-y-3">
            {/* Title */}
            <div>
              <span className="text-[11px] text-slate-500 block mb-0.5">Title</span>
              {editing ? (
                <input
                  type="text"
                  value={String(current.title ?? "")}
                  onChange={(e) => handleChange("title", e.target.value)}
                  className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full"
                />
              ) : (
                <span className="text-[13px] text-slate-200 font-medium">{String(current.title || "—")}</span>
              )}
            </div>
            {/* Slug */}
            <div>
              <span className="text-[11px] text-slate-500 block mb-0.5">Slug</span>
              {editing ? (
                <input
                  type="text"
                  value={String(current.slug ?? "")}
                  onChange={(e) => handleChange("slug", e.target.value)}
                  className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full font-mono"
                />
              ) : (
                <span className="text-[13px] text-slate-400 font-mono">{String(current.slug || "—")}</span>
              )}
            </div>
            {/* Category */}
            <div>
              <span className="text-[11px] text-slate-500 block mb-0.5">Category</span>
              {editing ? (
                <select
                  value={String(current.category ?? "industry")}
                  onChange={(e) => handleChange("category", e.target.value)}
                  className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c.charAt(0).toUpperCase() + c.slice(1)}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="text-[13px] text-slate-200 font-medium capitalize">{String(current.category || "—")}</span>
              )}
            </div>
            {/* Source Name */}
            <div>
              <span className="text-[11px] text-slate-500 block mb-0.5">Source Name</span>
              {editing ? (
                <input
                  type="text"
                  value={String(current.source_name ?? "")}
                  onChange={(e) => handleChange("source_name", e.target.value || null)}
                  className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full"
                />
              ) : (
                <span className="text-[13px] text-slate-200 font-medium">{String(current.source_name || "—")}</span>
              )}
            </div>
            {/* Source URL */}
            <div>
              <span className="text-[11px] text-slate-500 block mb-0.5">Source URL</span>
              {editing ? (
                <input
                  type="text"
                  value={String(current.source_url ?? "")}
                  onChange={(e) => handleChange("source_url", e.target.value)}
                  className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full font-mono"
                />
              ) : (
                <span className="text-[13px] text-slate-400 font-mono truncate block">{String(current.source_url || "—")}</span>
              )}
            </div>
          </div>
        </div>

        {/* Images card */}
        <div className="bg-slate-800/40 rounded-xl border border-slate-700/40 p-4">
          <h4 className="text-[11px] font-semibold text-green-500 uppercase tracking-widest mb-3">
            Images
          </h4>
          <div className="space-y-3">
            <div>
              <span className="text-[11px] text-slate-500 block mb-0.5">Image URL (from source)</span>
              {editing ? (
                <input
                  type="text"
                  value={String(current.image_url ?? "")}
                  onChange={(e) => handleChange("image_url", e.target.value || null)}
                  className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full font-mono"
                />
              ) : (
                <span className="text-[13px] text-slate-400 font-mono truncate block">
                  {current.image_url ? String(current.image_url).slice(0, 60) + "..." : "—"}
                </span>
              )}
              {Boolean(current.image_url) && !editing && (
                <img src={String(current.image_url)} alt="" className="mt-2 w-full h-24 object-cover rounded-lg bg-slate-700" />
              )}
            </div>
            <div>
              <span className="text-[11px] text-slate-500 block mb-0.5">AI Image URL (generated)</span>
              {editing ? (
                <input
                  type="text"
                  value={String(current.ai_image_url ?? "")}
                  onChange={(e) => handleChange("ai_image_url", e.target.value || null)}
                  className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full font-mono"
                />
              ) : (
                <span className="text-[13px] text-slate-400 font-mono truncate block">
                  {current.ai_image_url ? String(current.ai_image_url).slice(0, 60) + "..." : "—"}
                </span>
              )}
              {Boolean(current.ai_image_url) && !editing && (
                <img src={String(current.ai_image_url)} alt="" className="mt-2 w-full h-24 object-cover rounded-lg bg-slate-700" />
              )}
            </div>
          </div>
        </div>

        {/* Summary card (full width) */}
        <div className="xl:col-span-2 bg-slate-800/40 rounded-xl border border-slate-700/40 p-4">
          <h4 className="text-[11px] font-semibold text-green-500 uppercase tracking-widest mb-3">
            Summary
          </h4>
          {editing ? (
            <textarea
              value={String(current.summary ?? "")}
              onChange={(e) => handleChange("summary", e.target.value || null)}
              rows={3}
              className="bg-slate-700 border border-slate-600 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full resize-y leading-relaxed"
            />
          ) : (
            <p className="text-[13px] text-slate-300 leading-relaxed">
              {String(current.summary || "No summary")}
            </p>
          )}
        </div>

        {/* Content card (full width) */}
        <div className="xl:col-span-2 bg-slate-800/40 rounded-xl border border-slate-700/40 p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[11px] font-semibold text-green-500 uppercase tracking-widest">
              Content
            </h4>
            {Boolean(current.content) && (
              <span className="text-[11px] text-slate-600">
                {String(current.content ?? "").length.toLocaleString()} chars
              </span>
            )}
          </div>
          {editing ? (
            <textarea
              value={String(current.content ?? "")}
              onChange={(e) => handleChange("content", e.target.value || null)}
              rows={16}
              className="bg-slate-700 border border-slate-600 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full resize-y leading-relaxed font-mono"
            />
          ) : current.content ? (
            <div className="max-h-96 overflow-y-auto pr-2">
              {String(current.content)
                .split("\n\n")
                .map((paragraph, i) => {
                  const trimmed = paragraph.trim();
                  if (!trimmed) return null;
                  return (
                    <p key={i} className="text-[13px] text-slate-300 leading-relaxed mb-3">
                      {trimmed}
                    </p>
                  );
                })}
            </div>
          ) : (
            <p className="text-sm text-slate-600 italic">No content</p>
          )}
        </div>
      </div>
    </div>
  );
}
