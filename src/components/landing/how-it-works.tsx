"use client";

import { AnimatedContent } from "@/components/ui/reactbits/animated-content";

const steps = [
  {
    number: "01",
    title: "Find your match",
    description:
      "Browse hundreds of certified pre-owned EVs. Filter by range, battery health, brand, budget, and location to find the perfect fit.",
  },
  {
    number: "02",
    title: "Inspect & test drive",
    description:
      "Every vehicle comes with a detailed 200-point inspection report and battery health certificate. Schedule a test drive at your convenience.",
  },
  {
    number: "03",
    title: "Own it",
    description:
      "Complete your purchase with transparent pricing, easy financing options, and doorstep delivery. Drive away with confidence and a 7-day return guarantee.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-green-600">
            How it works
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900">
            Three steps to your next EV.
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {steps.map((step, index) => (
            <AnimatedContent key={step.number} delay={0.1 * (index + 1)}>
              <div>
                <span className="text-sm font-bold text-green-600">
                  {step.number}
                </span>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
