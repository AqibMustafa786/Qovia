"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { QoviaLogo } from "./QoviaLogo";
import { MagneticButton, PREMIUM_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "EXAMS", href: "#exams" },
  { label: "FEATURES", href: "#features" },
  { label: "PREVIEW", href: "#showcase" },
  { label: "ACCESS", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: PREMIUM_EASE }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#F2F3F5]/82 backdrop-blur-xl border-b border-[#E2E5E1]/80 py-2.5"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Clean Standalone QOVIA Brand Mark */}
          <a href="#" className="focus:outline-none shrink-0">
            <QoviaLogo size={28} variant="sage" />
          </a>

          {/* Right: Wacaco-Style Split Pill Nav + Solid Sage CTA Pill with Circular ↗ */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <nav
              aria-label="Main navigation"
              className="inline-flex items-center gap-1 rounded-full border border-[#1B201C]/22 bg-white/82 backdrop-blur-xl px-3 py-1.5 shadow-[0_6px_20px_-10px_rgba(27,32,28,0.12)]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.1em] text-[#1B201C]/80 hover:text-[#6B7D5C] rounded-full hover:bg-[#F2F3F5] transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <MagneticButton
              href="#download"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#6B7D5C] hover:bg-[#5c6d4e] text-white text-[11.5px] font-bold tracking-[0.1em] uppercase pl-5 pr-1.5 py-1.5 shadow-[0_10px_24px_-10px_rgba(107,125,92,0.6)] transition-all whitespace-nowrap shrink-0 group"
            >
              <span>GET QOVIA</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#1B201C] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300 shrink-0">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </MagneticButton>
          </div>

          {/* Mobile & Tablet Menu Button */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#1B201C]/20 bg-white/85 backdrop-blur-md text-[#1B201C] shrink-0 shadow-sm"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: PREMIUM_EASE }}
            className="fixed top-[68px] left-4 right-4 z-40 lg:hidden rounded-[26px] glass-card shadow-2xl p-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-2xl text-[13px] font-bold tracking-[0.08em] text-[#1B201C] hover:bg-[#F2F3F5] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#E2E5E1]">
                <a
                  href="#download"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6B7D5C] text-white font-bold uppercase tracking-[0.08em] py-3 text-[13px]"
                >
                  GET QOVIA FREE
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
