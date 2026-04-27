"use client";

import { AnimatedContent } from "@/components/ui/reactbits/animated-content";

export default function CtaSection() {
  return (
    <section className="px-6 py-24">
      <AnimatedContent>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-5xl font-black tracking-tight text-slate-900">
            Ready to go electric?
          </h2>
          <p className="mt-6 text-lg text-slate-500">
            Join thousands of happy EV owners who found their perfect ride on
            LatestEV. Your next car is waiting.
          </p>
          <div className="mt-10">
            <button className="rounded-full bg-slate-900 px-8 py-3.5 font-semibold text-white transition-colors hover:bg-slate-800">
              Explore All Cars
            </button>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
