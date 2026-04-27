import Link from "next/link";
import { cn } from "@/lib/utils";

const footerLinks = [
  { label: "Buy", href: "/buy" },
  { label: "Sell", href: "/sell" },
  { label: "Compare", href: "/compare" },
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100">
      <div
        className={cn(
          "mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-10 lg:px-12",
          "md:flex-row md:justify-between md:gap-0"
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0">
          <span className="text-lg font-extrabold tracking-tight text-green-600">
            Latest
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            EV
          </span>
        </Link>

        {/* Nav links */}
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-slate-600"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <p className="text-xs text-slate-300">2026 LatestEV</p>
      </div>
    </footer>
  );
}
