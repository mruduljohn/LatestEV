"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/lib/queries/vehicles";

interface CarSelectorProps {
  vehicles: Vehicle[];
  selected: Vehicle | null;
  onSelect: (vehicle: Vehicle) => void;
  placeholder?: string;
}

export default function CarSelector({
  vehicles,
  selected,
  onSelect,
  placeholder = "Select a car",
}: CarSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const grouped = useMemo(() => {
    const filtered = vehicles.filter((v) => {
      const term = search.toLowerCase();
      return (
        v.brand.toLowerCase().includes(term) ||
        v.model.toLowerCase().includes(term) ||
        (v.variant && v.variant.toLowerCase().includes(term))
      );
    });

    const groups: Record<string, Vehicle[]> = {};
    for (const v of filtered) {
      if (!groups[v.brand]) groups[v.brand] = [];
      groups[v.brand].push(v);
    }
    return groups;
  }, [vehicles, search]);

  return (
    <div ref={ref} className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-colors",
          open
            ? "border-green-300 ring-2 ring-green-100"
            : "border-slate-200 hover:border-slate-300",
          selected ? "text-slate-900" : "text-slate-400"
        )}
      >
        <span className="text-sm font-medium truncate">
          {selected
            ? `${selected.brand} ${selected.model}${
                selected.variant ? ` ${selected.variant}` : ""
              }`
            : placeholder}
        </span>
        {selected ? (
          <X
            className="w-4 h-4 text-slate-400 shrink-0 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(null as unknown as Vehicle);
            }}
          />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        )}
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl border border-slate-200 shadow-lg max-h-80 overflow-hidden">
          <div className="p-3 border-b border-slate-100">
            <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search brand or model..."
                className="bg-transparent text-sm outline-none flex-1 text-slate-900 placeholder:text-slate-400"
                autoFocus
              />
            </div>
          </div>
          <div className="overflow-y-auto max-h-56">
            {Object.keys(grouped).length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-slate-400">
                No vehicles found
              </div>
            ) : (
              Object.entries(grouped).map(([brand, cars]) => (
                <div key={brand}>
                  <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                    {brand}
                  </div>
                  {cars.map((car) => (
                    <button
                      key={car.slug}
                      onClick={() => {
                        onSelect(car);
                        setOpen(false);
                        setSearch("");
                      }}
                      className={cn(
                        "w-full px-4 py-2.5 text-left text-sm hover:bg-green-50 transition-colors flex items-center justify-between",
                        selected?.slug === car.slug &&
                          "bg-green-50 text-green-700"
                      )}
                    >
                      <span className="font-medium">
                        {car.model}
                        {car.variant && (
                          <span className="text-slate-400 font-normal ml-1">
                            {car.variant}
                          </span>
                        )}
                      </span>
                      {car.ex_showroom_price_lakhs && (
                        <span className="text-xs text-slate-400">
                          {car.ex_showroom_price_lakhs}L
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
