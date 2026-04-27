import { cn } from "@/lib/utils";
import type { SpecField } from "@/lib/constants/spec-sections";
import type { Vehicle } from "@/lib/queries/vehicles";

interface SpecRowProps {
  field: SpecField;
  car1: Vehicle;
  car2: Vehicle | null;
}

function formatValue(
  value: string | number | boolean | null | undefined,
  field: SpecField
): string {
  if (value === null || value === undefined) return "N/A";

  if (field.format === "boolean") {
    return value ? "Yes" : "No";
  }

  if (field.format === "number" && typeof value === "number") {
    const formatted =
      value % 1 !== 0 ? value.toFixed(1) : value.toString();
    return field.unit ? `${formatted} ${field.unit}` : formatted;
  }

  return String(value);
}

function getBetterSide(
  val1: string | number | boolean | null | undefined,
  val2: string | number | boolean | null | undefined,
  higherIsBetter: boolean | null
): "car1" | "car2" | null {
  if (higherIsBetter === null) return null;
  if (val1 === null || val1 === undefined) return val2 != null ? "car2" : null;
  if (val2 === null || val2 === undefined) return "car1";
  if (typeof val1 !== "number" || typeof val2 !== "number") return null;
  if (val1 === val2) return null;

  if (higherIsBetter) {
    return val1 > val2 ? "car1" : "car2";
  }
  return val1 < val2 ? "car1" : "car2";
}

export default function SpecRow({ field, car1, car2 }: SpecRowProps) {
  const val1 = car1[field.key];
  const val2 = car2 ? car2[field.key] : undefined;
  const better = car2 ? getBetterSide(val1, val2, field.higherIsBetter) : null;
  const isSingleMode = !car2;

  if (isSingleMode) {
    return (
      <div className="grid grid-cols-2 items-center py-3 border-b border-slate-50 last:border-0">
        <div className="text-sm text-slate-500 font-medium">{field.label}</div>
        <div className="text-sm font-semibold text-right text-slate-900">
          {formatValue(val1, field)}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop: 3-column row */}
      <div className="hidden sm:grid grid-cols-3 items-center py-3 border-b border-slate-50 last:border-0">
        <div className="text-sm text-slate-500 font-medium">{field.label}</div>
        <div
          className={cn(
            "text-sm font-semibold text-center",
            better === "car1"
              ? "text-green-600"
              : better === "car2"
              ? "text-slate-400"
              : "text-slate-900"
          )}
        >
          {formatValue(val1, field)}
        </div>
        <div
          className={cn(
            "text-sm font-semibold text-center",
            better === "car2"
              ? "text-green-600"
              : better === "car1"
              ? "text-slate-400"
              : "text-slate-900"
          )}
        >
          {formatValue(val2, field)}
        </div>
      </div>

      {/* Mobile: label on top, two values side by side */}
      <div className="sm:hidden py-3 border-b border-slate-50 last:border-0">
        <div className="text-xs text-slate-400 font-medium mb-1.5">
          {field.label}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div
            className={cn(
              "text-sm font-semibold",
              better === "car1"
                ? "text-green-600"
                : better === "car2"
                ? "text-slate-400"
                : "text-slate-900"
            )}
          >
            {formatValue(val1, field)}
          </div>
          <div
            className={cn(
              "text-sm font-semibold text-right",
              better === "car2"
                ? "text-green-600"
                : better === "car1"
                ? "text-slate-400"
                : "text-slate-900"
            )}
          >
            {formatValue(val2, field)}
          </div>
        </div>
      </div>
    </>
  );
}
