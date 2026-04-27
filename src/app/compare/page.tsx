"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowLeftRight } from "lucide-react";
import CarSelector from "@/components/compare/car-selector";
import ComparisonTable from "@/components/compare/comparison-table";
import type { Vehicle } from "@/lib/queries/vehicles";
import { createClient } from "@/lib/supabase/client";

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-20">
          <div className="inline-block w-6 h-6 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}

function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [car1, setCar1] = useState<Vehicle | null>(null);
  const [car2, setCar2] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch all vehicles on mount
  useEffect(() => {
    async function fetchVehicles() {
      const supabase = createClient();
      const { data } = await supabase
        .from("vehicles")
        .select("*")
        .eq("is_available", true)
        .order("brand");

      if (data) {
        setVehicles(data as Vehicle[]);

        // If URL has car slugs, pre-select them
        const slug1 = searchParams.get("car1");
        const slug2 = searchParams.get("car2");
        if (slug1) {
          const found1 = data.find((v: Vehicle) => v.slug === slug1);
          if (found1) setCar1(found1 as Vehicle);
        }
        if (slug2) {
          const found2 = data.find((v: Vehicle) => v.slug === slug2);
          if (found2) setCar2(found2 as Vehicle);
        }
      }
      setLoading(false);
    }
    fetchVehicles();
  }, [searchParams]);

  // Update URL when selection changes
  const updateUrl = useCallback(
    (c1: Vehicle | null, c2: Vehicle | null) => {
      const params = new URLSearchParams();
      if (c1) params.set("car1", c1.slug);
      if (c2) params.set("car2", c2.slug);
      const qs = params.toString();
      router.replace(qs ? `/compare?${qs}` : "/compare", { scroll: false });
    },
    [router]
  );

  const handleCar1 = (v: Vehicle | null) => {
    setCar1(v);
    updateUrl(v, car2);
  };

  const handleCar2 = (v: Vehicle | null) => {
    setCar2(v);
    updateUrl(car1, v);
  };

  const handleSwap = () => {
    const tmp = car1;
    setCar1(car2);
    setCar2(tmp);
    updateUrl(car2, tmp);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 lg:py-24">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-4">
          Compare
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-4">
          Compare EVs side by side.
        </h1>
        <p className="text-lg text-slate-500 max-w-lg mx-auto">
          Select two electric vehicles to see how they stack up across
          every specification.
        </p>
      </div>

      {/* Selectors */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-12">
        <div className="flex-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 block">
            Car 1
          </label>
          <CarSelector
            vehicles={vehicles}
            selected={car1}
            onSelect={handleCar1}
            placeholder="Select first car"
          />
        </div>
        <button
          onClick={handleSwap}
          className="self-center sm:mt-6 p-2.5 rounded-full border border-slate-200 hover:border-green-300 hover:bg-green-50 transition-colors"
          title="Swap cars"
        >
          <ArrowLeftRight className="w-4 h-4 text-slate-500 rotate-90 sm:rotate-0" />
        </button>
        <div className="flex-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 block">
            Car 2
          </label>
          <CarSelector
            vehicles={vehicles}
            selected={car2}
            onSelect={handleCar2}
            placeholder="Select second car"
          />
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="text-center py-20">
          <div className="inline-block w-6 h-6 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400 mt-3">Loading vehicles...</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !car1 && !car2 && (
        <div className="text-center py-20 bg-slate-50/50 rounded-3xl border border-slate-100">
          <ArrowLeftRight className="w-10 h-10 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">
            Select two cars above to start comparing
          </p>
          <p className="text-sm text-slate-400 mt-1">
            Choose from {vehicles.length} electric vehicles available in India
          </p>
        </div>
      )}

      {/* Comparison — works with one or two cars */}
      {!loading && (car1 || car2) && (
        <ComparisonTable
          car1={(car1 ?? car2)!}
          car2={car1 && car2 ? car2 : null}
        />
      )}
    </div>
  );
}
