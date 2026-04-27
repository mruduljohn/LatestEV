"use client";

import { SpotlightCard } from "@/components/ui/reactbits/spotlight-card";
import { AnimatedContent } from "@/components/ui/reactbits/animated-content";
import { ArrowRight } from "lucide-react";

const cars = [
  {
    name: "Tata Nexon EV Max LR",
    year: 2023,
    km: "12k km",
    range: "437 km",
    battery: "96%",
    price: "14.8L",
  },
  {
    name: "MG ZS EV Exclusive",
    year: 2023,
    km: "8.5k km",
    range: "461 km",
    battery: "98%",
    price: "18.2L",
  },
  {
    name: "Hyundai Ioniq 5",
    year: 2024,
    km: "3.2k km",
    range: "631 km",
    battery: "99%",
    price: "38.5L",
  },
];

export default function FeaturedListings() {
  return (
    <section className="bg-slate-50/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-green-600">
            Featured
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900">
            Handpicked for you.
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Our most popular certified pre-owned electric vehicles.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {cars.map((car, index) => (
            <AnimatedContent key={car.name} delay={0.1 * (index + 1)}>
              <SpotlightCard className="bg-white">
                {/* Image placeholder */}
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
                  <span className="text-sm font-medium text-slate-300">
                    {car.name}
                  </span>
                </div>

                <div className="p-6">
                  {/* Certified tag */}
                  <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-600">
                    Certified
                  </span>

                  {/* Car info */}
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {car.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {car.year} &middot; {car.km}
                  </p>

                  {/* Specs badges */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                      {car.range} range
                    </span>
                    <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                      {car.battery} battery
                    </span>
                  </div>

                  {/* Price + View */}
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-900">
                      {car.price}
                    </span>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-green-600 transition-colors hover:text-green-700"
                    >
                      View
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
