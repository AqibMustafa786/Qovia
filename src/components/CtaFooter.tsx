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
    <footer className="pt-16 sm:pt-24 pb-10 bg-[#F2F3F5] overflow-hidden">
      {/* High-Impact Rounded CTA Banner */}
      <section id="download" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DirectionalReveal direction="bottom" distance={46}>
          <div className="relative rounded-[36px] sm:rounded-[44px] overflow-hidden bg-[#1B201C] text-white px-6 py-20 sm:px-14 sm:py-28 shadow-[0_32px_70px_-24px_rgba(27,32,28,0.45)]">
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

      {/* Grand Multi-Column Architectural Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-28 sm:mt-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14 pb-20 sm:pb-24 border-b border-[#E2E5E1]">
          <DirectionalReveal direction="left" distance={28} className="md:col-span-5">
            <QoviaLogo size={36} variant="sage" />
            <p className="mt-5 text-[15.5px] text-[#6E7570] max-w-sm leading-relaxed">
              Calm, adaptive exam preparation built for Pakistani students—from Matric &amp; Intermediate boards to MDCAT, ECAT, NUST NET, CSS, FPSC, SPSC, STS &amp; ECP.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-semibold text-[#1B201C]">
                Zero Ads
              </span>
              <span className="rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-semibold text-[#1B201C]">
                Verified MCQs
              </span>
              <span className="rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-semibold text-[#6B7D5C]">
                Early Access Free
              </span>
            </div>
          </DirectionalReveal>

          <DirectionalReveal direction="bottom" delay={0.08} distance={24} className="md:col-span-2">
            <h4 className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1B201C]">
              Platform
            </h4>
            <ul className="mt-5 space-y-3.5 text-[14.5px] text-[#6E7570]">
              <li><a href="#exams" className="hover:text-[#1B201C] transition-colors">Explore Exams</a></li>
              <li><a href="/past-papers" className="hover:text-[#1B201C] transition-colors">CSS Past Papers</a></li>
              <li><a href="#features" className="hover:text-[#1B201C] transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-[#1B201C] transition-colors">How it works</a></li>
              <li><a href="#showcase" className="hover:text-[#1B201C] transition-colors">App Preview</a></li>
              <li><a href="#pricing" className="hover:text-[#1B201C] transition-colors">Early Access</a></li>
            </ul>
          </DirectionalReveal>

          <DirectionalReveal direction="bottom" delay={0.14} distance={24} className="md:col-span-3">
            <h4 className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1B201C]">
              Exam Tracks
            </h4>
            <ul className="mt-5 space-y-3.5 text-[14.5px] text-[#6E7570]">
              <li>Matric &amp; Intermediate Boards</li>
              <li>MDCAT &amp; NUMS Medical</li>
              <li>ECAT, NUST NET &amp; FAST</li>
              <li>CSS, PMS, FPSC &amp; SPSC</li>
              <li>STS, ECP &amp; Sindh Teaching</li>
            </ul>
          </DirectionalReveal>

          <DirectionalReveal direction="right" delay={0.18} distance={24} className="md:col-span-2">
            <h4 className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#1B201C]">
              Official &amp; Legal
            </h4>
            <ul className="mt-5 space-y-3.5 text-[14.5px] text-[#6E7570]">
              <li><a href="/about" className="hover:text-[#1B201C] transition-colors">About QOVIA</a></li>
              <li><a href="/support" className="hover:text-[#1B201C] transition-colors">Help &amp; Support</a></li>
              <li><a href="/privacy-policy" className="hover:text-[#1B201C] transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-[#1B201C] transition-colors">Terms of Service</a></li>
              <li><a href="/disclaimer" className="hover:text-[#1B201C] transition-colors">Disclaimer</a></li>
              <li><a href="/delete-account" className="hover:text-[#1B201C] transition-colors">Delete Account</a></li>
            </ul>
          </DirectionalReveal>
        </div>

        <div className="pt-10 pb-12 sm:pb-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#6E7570]">
          <p>© {new Date().getFullYear()} QOVIA. Independent Educational Platform · Pakistan.</p>
          <p className="font-medium">
            <a href="mailto:support@qovia.pk" className="hover:text-[#1B201C] transition-colors">
              support@qovia.pk
            </a>
          </p>
        </div>

        {/* Oversized Editorial Footer Wordmark */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none text-center overflow-hidden pt-2"
        >
          <span className="block text-[21vw] sm:text-[18vw] lg:text-[190px] font-black tracking-[-0.065em] leading-[0.82] text-[#6B7D5C]/[0.12]">
            QOVIA
          </span>
        </div>
      </div>
    </footer>
  );
}
