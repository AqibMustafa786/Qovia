import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { QoviaLogo } from "./QoviaLogo";

export const OFFICIAL_PAGES = [
  { num: "01", href: "/about", label: "About QOVIA", short: "ABOUT" },
  { num: "02", href: "/support", label: "Help & Support", short: "SUPPORT" },
  { num: "03", href: "/privacy-policy", label: "Privacy Policy", short: "PRIVACY" },
  { num: "04", href: "/terms", label: "Terms of Service", short: "TERMS" },
  { num: "05", href: "/disclaimer", label: "Disclaimer", short: "DISCLAIMER" },
  { num: "06", href: "/delete-account", label: "Delete Account", short: "DELETE" },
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
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F2F3F5] bg-qovia-dots text-[#1B201C] relative">
      {/* Subtle Sage Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-gradient-to-b from-[#6B7D5C]/16 via-[#8FA37E]/8 to-transparent blur-3xl"
      />

      {/* Wacaco-Matched Split-Pill Header (Zero Double-Stacked Pills) */}
      <header className="sticky top-0 z-40 bg-[#F2F3F5]/82 backdrop-blur-xl border-b border-[#E2E5E1]/75 py-3.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link href="/" className="focus:outline-none shrink-0">
            <QoviaLogo size={28} variant="sage" />
          </Link>

          {/* Desktop Outlined Nav Pill + Solid Sage Home Pill */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <nav
              aria-label="Official QOVIA pages"
              className="inline-flex items-center gap-0.5 rounded-full border border-[#1B201C]/20 bg-white/82 backdrop-blur-xl px-2.5 py-1.5 shadow-[0_6px_20px_-10px_rgba(27,32,28,0.12)]"
            >
              {OFFICIAL_PAGES.map((page) => {
                const isActive = page.href === activePath;
                return (
                  <Link
                    key={page.href}
                    href={page.href}
                    className={`px-3 py-1.5 text-[11px] font-bold tracking-[0.1em] rounded-full transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-[#6B7D5C] text-white shadow-sm"
                        : "text-[#1B201C]/75 hover:text-[#6B7D5C] hover:bg-[#F2F3F5]"
                    }`}
                  >
                    {page.short}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B201C] hover:bg-[#2c332d] text-white text-[11px] font-bold tracking-[0.1em] uppercase pl-1.5 pr-4 py-1.5 transition-colors whitespace-nowrap shrink-0 group"
            >
              <span className="w-7 h-7 rounded-full bg-white text-[#1B201C] flex items-center justify-center shrink-0">
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
              <span>HOME</span>
            </Link>
          </div>

          {/* Mobile/Tablet Back Pill */}
          <Link
            href="/"
            className="lg:hidden inline-flex items-center gap-1.5 rounded-full bg-[#6B7D5C] text-white text-[12px] font-bold uppercase tracking-[0.08em] pl-1.5 pr-3.5 py-1.5 shrink-0"
          >
            <span className="w-6 h-6 rounded-full bg-white text-[#1B201C] flex items-center justify-center">
              <ArrowLeft className="w-3 h-3" />
            </span>
            Home
          </Link>
        </div>
      </header>

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
        {/* Mobile/Tablet Swipeable Single-Row Dock */}
        <div className="lg:hidden flex -mx-4 px-4 mb-6">
          <nav
            aria-label="Official pages mobile navigation"
            className="inline-flex flex-nowrap items-center gap-1 rounded-full glass-pill p-1.5 overflow-x-auto no-scrollbar max-w-full"
          >
            {OFFICIAL_PAGES.map((page) => {
              const isActive = page.href === activePath;
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? "bg-[#6B7D5C] text-white"
                      : "text-[#6E7570] hover:text-[#1B201C]"
                  }`}
                >
                  {page.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sculptural Sage-Olive Hero Banner Card with Top-Right Corner Notch */}
        <section className="relative rounded-[28px] sm:rounded-[34px] glass-sage text-white p-6 sm:p-10 lg:p-12 overflow-hidden">
          <div className="absolute inset-0 bg-qovia-dots-dark opacity-45 pointer-events-none" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-white/10 blur-3xl"
          />

          {/* Sculpted Top-Right Architectural Meta Tab (Desktop) */}
          <div className="hidden sm:flex absolute top-0 right-0 rounded-bl-[24px] bg-[#F2F3F5] text-[#1B201C] px-5 py-3 items-center gap-2.5 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#6B7D5C]" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.12em]">
              Official · {effectiveDate}
            </span>
          </div>

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/16 border border-white/25 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              {badge}
            </span>

            <h1 className="mt-4 sm:mt-5 text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.04em] leading-[1.08] text-white">
              {title}
            </h1>

            <p className="mt-3.5 text-[15px] sm:text-[17px] text-[#E7EEE2] leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            <p className="sm:hidden mt-4 text-[12px] font-semibold text-[#D5E0CE]">
              Effective: {effectiveDate} · qovia.vercel.app
            </p>
          </div>
        </section>

        {/* Asymmetric 12-Col Editorial Grid: Left Sticky Directory + Right Liquid-Glass Reading Canvas */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Sticky Directory Rail (4 cols, Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-[26px] glass-card p-5">
              <p className="px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6E7570] mb-3">
                Official Directory
              </p>
              <nav className="space-y-1">
                {OFFICIAL_PAGES.map((page) => {
                  const isActive = page.href === activePath;
                  return (
                    <Link
                      key={page.href}
                      href={page.href}
                      className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-[14px] font-semibold transition-all ${
                        isActive
                          ? "bg-[#6B7D5C] text-white shadow-sm"
                          : "text-[#1B201C] hover:bg-[#F2F3F5]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-[11px] font-extrabold tabular-nums ${
                            isActive ? "text-[#E7EEE2]" : "text-[#6E7570]"
                          }`}
                        >
                          {page.num}
                        </span>
                        <span>{page.label}</span>
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 ${
                          isActive ? "text-white" : "text-[#6E7570]"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Direct Support Mini Card */}
            <div className="rounded-[26px] bg-[#1B201C] text-white p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-qovia-dots-dark opacity-60 pointer-events-none" />
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-white/12 flex items-center justify-center mb-3.5">
                  <Mail className="w-4 h-4 text-[#A8BC97]" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A8BC97]">
                  Need Assistance?
                </p>
                <p className="mt-1.5 text-[14px] text-[#E7EEE2] leading-relaxed">
                  Questions about your account, privacy, or syllabus corrections?
                </p>
                <a
                  href="mailto:support@qovia.pk"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white text-[#1B201C] hover:bg-[#F2F3F5] text-[12.5px] font-bold px-4 py-2 transition-colors"
                >
                  support@qovia.pk
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </aside>

          {/* Right Main Liquid-Glass Reading Canvas (8 cols) */}
          <article className="lg:col-span-8 glass-card rounded-[28px] sm:rounded-[34px] p-6 sm:p-10 lg:p-11">
            <div className="space-y-8 text-[15.5px] leading-[1.75] text-[#3A413C]">
              {children}
            </div>
          </article>
        </div>

        {/* Grand Cohesive Footer */}
        <footer className="mt-20 pt-10 border-t border-[#E2E5E1]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#6E7570]">
            <p>© {new Date().getFullYear()} QOVIA. Independent Educational Platform · Pakistan.</p>
            <div className="flex flex-wrap justify-center gap-4">
              {OFFICIAL_PAGES.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="hover:text-[#1B201C] transition-colors"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="select-none pointer-events-none text-center overflow-hidden pt-8"
          >
            <span className="block text-[18vw] lg:text-[155px] font-black tracking-[-0.065em] leading-[0.82] text-[#6B7D5C]/[0.11]">
              QOVIA
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}
