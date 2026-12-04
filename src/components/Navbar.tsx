"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { QoviaLogo } from "./QoviaLogo";
import { MagneticButton, PREMIUM_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Explore Exams", href: "#exams" },
  { label: "Features", href: "#features" },
  { label: "App Preview", href: "#showcase" },
  { label: "Early Access", href: "#pricing" },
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
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: PREMIUM_EASE }}
        className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none"
      >
        <div
          className={`pointer-events-auto mx-auto transition-all duration-500 ease-out rounded-full glass-pill ${
            scrolled
              ? "max-w-5xl py-2 px-4 sm:px-5"
              : "max-w-6xl py-2.5 sm:py-3 px-4 sm:px-6"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <a href="#" className="focus:outline-none shrink-0">
              <QoviaLogo size={26} variant="sage" />
            </a>

            <nav className="hidden lg:flex items-center gap-0.5 shrink-0">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 text-[13.5px] font-medium text-[#6E7570] hover:text-[#1B201C] rounded-full hover:bg-[#F2F3F5] transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a
                href="#download"
                className="px-3.5 py-2 text-[13.5px] font-semibold text-[#1B201C] hover:text-[#6B7D5C] transition-colors whitespace-nowrap shrink-0"
              >
                Web App
              </a>
              <MagneticButton
                href="#download"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#6B7D5C] hover:bg-[#5d6e4f] text-white text-[13.5px] font-semibold px-4.5 py-2 shadow-[0_6px_18px_-6px_rgba(107,125,92,0.55)] transition-colors whitespace-nowrap shrink-0"
              >
                Get QOVIA
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </MagneticButton>
            </div>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F2F3F5] text-[#1B201C] shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: PREMIUM_EASE }}
            className="fixed top-20 left-4 right-4 z-40 lg:hidden rounded-[28px] glass-card shadow-2xl p-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-2xl text-[15px] font-medium text-[#1B201C] hover:bg-[#F2F3F5] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#E2E5E1] flex flex-col gap-2">
                <a
                  href="#download"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6B7D5C] text-white font-semibold py-3 text-[15px]"
                >
                  Start Free on QOVIA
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
