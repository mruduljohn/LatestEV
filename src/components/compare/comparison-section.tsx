"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SpecSection } from "@/lib/constants/spec-sections";
import type { Vehicle } from "@/lib/queries/vehicles";
import SpecRow from "./spec-row";

interface ComparisonSectionProps {
  section: SpecSection;
  car1: Vehicle;
  car2: Vehicle | null;
  defaultOpen?: boolean;
}

export default function ComparisonSection({
  section,
  car1,
  car2,
  defaultOpen = true,
}: ComparisonSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="mb-6">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 group cursor-pointer"
      >
        <h3 className="text-xs font-semibold text-green-600 uppercase tracking-widest">
          {section.title}
        </h3>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-slate-400 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <div className="bg-white rounded-2xl border border-slate-100 px-6 py-2">
          {section.fields.map((field) => (
            <SpecRow key={field.key} field={field} car1={car1} car2={car2} />
          ))}
        </div>
      )}
    </div>
  );
}
