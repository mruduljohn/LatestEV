"use client";

import { GradientText } from "@/components/ui/reactbits/gradient-text";
import { AnimatedContent } from "@/components/ui/reactbits/animated-content";

export default function Hero() {
  return (
    <section className="px-6">
      <AnimatedContent>
        <div className="mx-auto max-w-[900px] pt-20 sm:pt-[120px] pb-16 sm:pb-[80px] text-center">
          <div className="mb-8 inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-1.5">
            <span className="text-xs font-semibold text-green-600">
              India&apos;s first pre-owned EV platform
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-none text-slate-900">
            The smarter way to
            <br />
            <GradientText>go electric.</GradientText>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg text-slate-500">
            Buy and sell certified pre-owned electric vehicles. Every battery
            verified. Every car inspected. Zero compromises.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button className="rounded-full bg-slate-900 px-8 py-3.5 font-semibold text-white transition-colors hover:bg-slate-800">
              Browse Cars
            </button>
            <button className="rounded-full border border-slate-200 px-8 py-3.5 font-semibold text-slate-900 transition-colors hover:border-slate-300">
              Sell Your EV
            </button>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
