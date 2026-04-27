"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Buy", href: "/buy" },
  { label: "Sell", href: "/sell" },
  { label: "Compare", href: "/compare" },
  { label: "News", href: "/news" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        "border-b border-slate-100/50",
        "bg-white/80 backdrop-blur-lg"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0">
          <span className="text-xl font-extrabold tracking-tight text-green-600">
            Latest
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            EV
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/sell"
            className={cn(
              "inline-flex items-center justify-center",
              "rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white",
              "transition-colors hover:bg-slate-800"
            )}
          >
            List Your EV
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:text-slate-900 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-100/50 bg-white/95 backdrop-blur-lg md:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-6 pb-4 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/sell"
              className={cn(
                "mt-2 block w-full rounded-full bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white",
                "transition-colors hover:bg-slate-800"
              )}
              onClick={() => setMobileOpen(false)}
            >
              List Your EV
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
