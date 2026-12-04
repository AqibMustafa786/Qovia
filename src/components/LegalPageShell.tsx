import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { QoviaLogo } from "./QoviaLogo";

export const OFFICIAL_PAGES = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/delete-account", label: "Delete Account" },
  { href: "/support", label: "Support" },
  { href: "/about", label: "About" },
] as const;

interface LegalPageShellProps {
  activePath: string;
  badge: string;
  title: string;
  subtitle: string;
  effectiveDate?: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  activePath,
  badge,
  title,
  subtitle,
  effectiveDate = "December 1, 2026",
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-[#F2F3F5] bg-qovia-dots text-[#1B201C] relative overflow-x-hidden">
      {/* Ambient liquid-glass sage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-gradient-to-b from-[#6B7D5C]/18 via-[#8FA37E]/8 to-transparent blur-3xl"
      />

      {/* Floating Glass Header */}
      <header className="sticky top-3 z-40 px-4 sm:px-6 pt-3">
        <div className="max-w-4xl mx-auto rounded-full glass-pill px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
          <Link href="/" className="focus:outline-none">
            <QoviaLogo size={26} variant="sage" />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6B7D5C] hover:bg-[#5d6e4f] text-white text-[13px] font-semibold px-4 py-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-20">
        {/* Swipeable Official Pages Nav Dock */}
        <div className="flex justify-start sm:justify-center -mx-4 px-4 sm:mx-0 sm:px-0 mb-8">
          <nav
            aria-label="Official QOVIA pages"
            className="inline-flex flex-nowrap items-center gap-1 rounded-full glass-pill p-1.5 overflow-x-auto no-scrollbar max-w-full"
          >
            {OFFICIAL_PAGES.map((page) => {
              const isActive = page.href === activePath;
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  className={`rounded-full px-3.5 py-2 text-[12.5px] sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? "bg-[#6B7D5C] text-white shadow-sm"
                      : "text-[#6E7570] hover:text-[#1B201C]"
                  }`}
                >
                  {page.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Main Liquid Glass Document Card */}
        <article className="glass-card rounded-[28px] sm:rounded-[34px] p-6 sm:p-10 lg:p-12">
          <div className="pb-6 sm:pb-8 border-b border-[#E2E5E1]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#6B7D5C]/12 text-[#6B7D5C] px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.12em]">
              {badge}
            </span>
            <h1 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-[-0.035em] leading-[1.12] text-[#1B201C]">
              {title}
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#6E7570] leading-relaxed">
              {subtitle}
            </p>
            <p className="mt-3 text-[12.5px] font-medium text-[#6E7570]">
              Effective Date: <strong className="text-[#1B201C]">{effectiveDate}</strong> · Official Website:{" "}
              <a
                href="https://qovia.vercel.app"
                className="text-[#6B7D5C] underline underline-offset-4"
              >
                qovia.vercel.app
              </a>
            </p>
          </div>

          <div className="mt-7 sm:mt-8 space-y-7 text-[15px] leading-[1.7] text-[#3A413C]">
            {children}
          </div>
        </article>

        {/* Compact Official Footer */}
        <footer className="mt-10 pt-6 border-t border-[#E2E5E1] flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#6E7570]">
          <p>© {new Date().getFullYear()} QOVIA. Independent Educational Platform.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#1B201C]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#1B201C]">Terms</Link>
            <Link href="/disclaimer" className="hover:text-[#1B201C]">Disclaimer</Link>
            <Link href="/delete-account" className="hover:text-[#1B201C]">Delete Account</Link>
            <Link href="/support" className="hover:text-[#1B201C]">Support</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
