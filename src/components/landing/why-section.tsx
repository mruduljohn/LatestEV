"use client";

import { AnimatedContent } from "@/components/ui/reactbits/animated-content";
import { Zap, CheckCircle2, RotateCcw } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Battery Health Report",
    description:
      "Every EV comes with a comprehensive battery diagnostics report. Know the exact state of health, charge cycles, and projected range before you buy.",
  },
  {
    icon: CheckCircle2,
    title: "200-Point Inspection",
    description:
      "Our certified technicians inspect every vehicle across 200 checkpoints covering drivetrain, electronics, suspension, body, and safety systems.",
  },
  {
    icon: RotateCcw,
    title: "7-Day Returns",
    description:
      "Not completely satisfied? Return the vehicle within 7 days of delivery for a full refund. No questions asked, no hidden charges.",
  },
];

export default function WhySection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-green-600">
            Why LatestEV
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900">
            Built for confidence.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <AnimatedContent key={reason.title} delay={0.1 * (index + 1)}>
              <div className="rounded-2xl border border-slate-100 p-8 transition-colors hover:border-green-200">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                  <reason.icon size={22} className="text-green-600" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {reason.description}
                </p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
