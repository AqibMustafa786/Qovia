"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Globe, Smartphone } from "lucide-react";
import { QoviaLogo } from "./QoviaLogo";
import {
  DirectionalReveal,
  MagneticButton,
  SplitHeadline,
} from "./MotionPrimitives";

export function CtaFooter() {
  return (
    <footer className="pt-8 pb-12 bg-[#F2F3F5] overflow-hidden cv-auto">
      {/* High-Impact Rounded CTA Banner */}
      <section id="download" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DirectionalReveal direction="bottom" distance={46}>
          <div className="relative rounded-[36px] sm:rounded-[44px] overflow-hidden bg-[#1B201C] text-white px-6 py-16 sm:px-14 sm:py-24 shadow-[0_32px_70px_-24px_rgba(27,32,28,0.45)]">
            {/* Custom Generated Abstract Architectural Backdrop */}
            <Image
              src="/images/cta-backdrop.jpg"
              alt=""
              aria-hidden="true"
              fill
              quality={72}
              sizes="100vw"
              className="object-cover opacity-55 mix-blend-luminosity scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#1B201C]/88 via-[#1B201C]/72 to-[#6B7D5C]/65" />

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <DirectionalReveal direction="top" distance={20}>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#E7EEE2]">
                  Web &amp; Android Preview · iOS Coming Soon
                </span>
              </DirectionalReveal>

              <SplitHeadline
                as="h2"
                text="Ready to turn calm daily practice into top ranks?"
                highlightWord="top"
                delay={0.08}
                className="mt-5 text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.04em] leading-[1.05] text-white"
              />

              <DirectionalReveal direction="bottom" delay={0.2} distance={22}>
                <p className="mt-5 text-base sm:text-lg text-[#D5E0CE] max-w-xl mx-auto leading-relaxed">
                  Start your structured exam preparation with QOVIA — adaptive practice, timed mocks, and verified explanations in one calm workspace.
                </p>
              </DirectionalReveal>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <DirectionalReveal direction="left" delay={0.28} distance={28}>
                  <MagneticButton
                    href="#download"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[#F2F3F5] text-[#1B201C] font-bold px-7 py-4 text-[15px] shadow-xl transition-colors"
                  >
                    <Smartphone className="w-4 h-4 text-[#6B7D5C]" />
                    Download Mobile App
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>
                </DirectionalReveal>

                <DirectionalReveal direction="right" delay={0.32} distance={28}>
                  <MagneticButton
                    href="#download"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold px-7 py-4 text-[15px] transition-colors"
                  >
                    <Globe className="w-4 h-4 text-[#D5E0CE]" />
                    Launch QOVIA Web
                  </MagneticButton>
                </DirectionalReveal>
              </div>
            </div>
          </div>
        </DirectionalReveal>
      </section>

      {/* Clean Multi-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#E2E5E1]">
          <DirectionalReveal direction="left" distance={28} className="md:col-span-5">
            <QoviaLogo size={32} variant="sage" />
            <p className="mt-4 text-[14.5px] text-[#6E7570] max-w-sm leading-relaxed">
              Calm, adaptive AI exam preparation built for Pakistani students—from Class 9 board exams to MDCAT, ECAT, CSS, and federal commissions.
            </p>
          </DirectionalReveal>

          <DirectionalReveal direction="bottom" delay={0.08} distance={24} className="md:col-span-2">
            <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#1B201C]">
              Platform
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6E7570]">
              <li><a href="#features" className="hover:text-[#1B201C] transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-[#1B201C] transition-colors">How it works</a></li>
              <li><a href="#showcase" className="hover:text-[#1B201C] transition-colors">App Preview</a></li>
              <li><a href="#pricing" className="hover:text-[#1B201C] transition-colors">Pricing</a></li>
            </ul>
          </DirectionalReveal>

          <DirectionalReveal direction="bottom" delay={0.14} distance={24} className="md:col-span-3">
            <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#1B201C]">
              Exam Tracks
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6E7570]">
              <li>Matric &amp; Intermediate Boards</li>
              <li>MDCAT &amp; NUMS Medical</li>
              <li>ECAT, NUST NET &amp; FAST</li>
              <li>CSS, PMS, FPSC &amp; SPSC</li>
            </ul>
          </DirectionalReveal>

          <DirectionalReveal direction="right" delay={0.18} distance={24} className="md:col-span-2">
            <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#1B201C]">
              Official &amp; Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6E7570]">
              <li><a href="/about" className="hover:text-[#1B201C] transition-colors">About QOVIA</a></li>
              <li><a href="/support" className="hover:text-[#1B201C] transition-colors">Help &amp; Support</a></li>
              <li><a href="/privacy-policy" className="hover:text-[#1B201C] transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-[#1B201C] transition-colors">Terms of Service</a></li>
              <li><a href="/disclaimer" className="hover:text-[#1B201C] transition-colors">Disclaimer</a></li>
              <li><a href="/delete-account" className="hover:text-[#1B201C] transition-colors">Delete Account</a></li>
            </ul>
          </DirectionalReveal>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#6E7570]">
          <p>© {new Date().getFullYear()} QOVIA. Independent Educational Platform · Pakistan.</p>
          <p className="font-medium">
            <a href="mailto:support@qovia.pk" className="hover:text-[#1B201C] transition-colors">
              support@qovia.pk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
