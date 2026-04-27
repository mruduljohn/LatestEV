"use client";

import { useState } from "react";
import { specSections } from "@/lib/constants/spec-sections";
import { cn } from "@/lib/utils";
import { Save, X, Pencil } from "lucide-react";

interface VehicleDetailProps {
  data: Record<string, unknown>;
  onSave: (updates: Record<string, unknown>) => Promise<void>;
}

const metaFields = [
  { key: "slug", label: "Slug" },
  { key: "brand", label: "Brand" },
  { key: "model", label: "Model" },
  { key: "variant", label: "Variant" },
  { key: "image_url", label: "Image URL" },
  { key: "body_type", label: "Body Type" },
];

function FieldInput({
  fieldKey,
  value,
  format,
  editing,
  onChange,
}: {
  fieldKey: string;
  value: unknown;
  format?: "number" | "boolean" | "text";
  editing: boolean;
  onChange: (key: string, val: unknown) => void;
}) {
  if (!editing) {
    const display =
      value === null || value === undefined
        ? "—"
        : value === true
        ? "Yes"
        : value === false
        ? "No"
        : String(value);
    return (
      <span
        className={cn(
          "text-[13px]",
          value === null || value === undefined
            ? "text-slate-600"
            : value === true
            ? "text-green-400 font-medium"
            : value === false
            ? "text-slate-500 font-medium"
            : "text-slate-200 font-medium"
        )}
      >
        {display}
      </span>
    );
  }

  if (format === "boolean") {
    return (
      <select
        value={value === true ? "true" : value === false ? "false" : "null"}
        onChange={(e) => {
          const v = e.target.value;
          onChange(fieldKey, v === "true" ? true : v === "false" ? false : null);
        }}
        className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full"
      >
        <option value="null">N/A</option>
        <option value="true">Yes</option>
        <option value="false">No</option>
      </select>
    );
  }

  if (format === "number") {
    return (
      <input
        type="number"
        step="any"
        value={value === null || value === undefined ? "" : String(value)}
        onChange={(e) => {
          const v = e.target.value;
          onChange(fieldKey, v === "" ? null : Number(v));
        }}
        className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full"
      />
    );
  }

  return (
    <input
      type="text"
      value={value === null || value === undefined ? "" : String(value)}
      onChange={(e) => {
        onChange(fieldKey, e.target.value || null);
      }}
      className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-green-500 w-full"
    />
  );
}

export default function VehicleDetail({ data, onSave }: VehicleDetailProps) {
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

  return (
    <div>
      {/* Edit toolbar */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
          Specifications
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
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {/* Meta / identity card */}
        <div className="bg-slate-800/40 rounded-xl border border-slate-700/40 p-4">
          <h4 className="text-[11px] font-semibold text-green-500 uppercase tracking-widest mb-3">
            Identity
          </h4>
          <div className="space-y-3">
            {metaFields.map((f) => (
              <div key={f.key}>
                <span className="text-[11px] text-slate-500 block mb-0.5">{f.label}</span>
                <FieldInput
                  fieldKey={f.key}
                  value={current[f.key]}
                  format="text"
                  editing={editing}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Spec section cards */}
        {specSections.map((section) => {
          const hasAnyValue = section.fields.some(
            (f) => current[f.key] !== null && current[f.key] !== undefined
          );

          return (
            <div
              key={section.title}
              className={cn(
                "bg-slate-800/40 rounded-xl border border-slate-700/40 p-4",
                !hasAnyValue && !editing && "opacity-30"
              )}
            >
              <h4 className="text-[11px] font-semibold text-green-500 uppercase tracking-widest mb-3">
                {section.title}
              </h4>
              <div className="space-y-3">
                {section.fields.map((field) => (
                  <div key={field.key}>
                    <span className="text-[11px] text-slate-500 block mb-0.5">
                      {field.label}
                      {field.unit && (
                        <span className="text-slate-600"> ({field.unit})</span>
                      )}
                    </span>
                    <FieldInput
                      fieldKey={field.key}
                      value={current[field.key]}
                      format={field.format}
                      editing={editing}
                      onChange={handleChange}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
