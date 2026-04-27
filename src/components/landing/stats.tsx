"use client";

import { CountUp } from "@/components/ui/reactbits/count-up";

const stats = [
  { target: 500, suffix: "+", label: "Verified EVs" },
  { target: 15, suffix: "", label: "Brands" },
  { target: 150, suffix: "+", label: "Cities" },
  { target: 98, suffix: "%", label: "Happy Buyers" },
];

export default function Stats() {
  return (
    <section className="py-18">
      {/* Gradient strip */}
      <div
        className="mx-auto mb-16 h-px max-w-xl"
        style={{
          background:
            "linear-gradient(to right, transparent, #16a34a, transparent)",
        }}
      />

      <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-20 px-6">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-5xl font-black tracking-tight text-slate-900">
              <CountUp target={stat.target} suffix={stat.suffix} />
            </div>
            <div className="mt-1 text-xs font-medium uppercase tracking-widest text-slate-400">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
