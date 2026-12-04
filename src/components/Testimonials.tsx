"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Layers,
  RefreshCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { DirectionalReveal, SplitHeadline } from "./MotionPrimitives";

const PILLARS = [
  {
    num: "01",
    icon: ShieldCheck,
    title: "Zero Duplicate MCQs",
    badge: "Quality Audited",
    body: "Every question bank is audited for exact and conceptual duplicates before publishing—so your study hours never go to waste on repeated stems.",
    dir: "left" as const,
  },
  {
    num: "02",
    icon: CheckCircle2,
    title: "Honest Source Labeling",
    badge: "Full Transparency",
    body: "We clearly distinguish verified past-paper items from syllabus-aligned practice questions and dated current affairs—never mislabeling practice content.",
    dir: "bottom" as const,
  },
  {
    num: "03",
    icon: RefreshCcw,
    title: "2-in-a-Row Mistake Clearing",
    badge: "True Retention",
    body: "Wrong answers move into your personal Mistakes Queue and only clear once you answer them correctly twice consecutively.",
    dir: "right" as const,
  },
  {
    num: "04",
    icon: Eye,
    title: "Eye-Friendly Calm UI",
    badge: "Zero Ads",
    body: "No flashing pop-ups, no ad banners, and no harsh glare. Our warm sage-and-alabaster canvas is tuned for long late-night study sessions.",
    dir: "left" as const,
  },
  {
    num: "05",
    icon: Layers,
    title: "Beyond Just MCQs",
    badge: "Complete Prep",
    body: "Combine MCQ practice with timed mock simulations, 51 structured English writing lessons, essay practice timers, and subject accuracy tracking.",
    dir: "top" as const,
  },
  {
    num: "06",
    icon: Smartphone,
    title: "Private Cloud Sync",
    badge: "Firebase Secured",
    body: "Your streaks, bookmarks, mistake queues, and session history stay privately tied to your account—with instant in-app account deletion anytime.",
    dir: "right" as const,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-36 bg-[#F2F3F5] relative overflow-x-clip">
      {/* Hidden SVG ClipPaths for Mirrored Sculptural Stage (Top-Right Concave + Bottom-Left 45° Chamfer) */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          {/* Panoramic banner with top-right inverted cutout & bottom-left 45° diagonal chamfer */}
          <clipPath id="qovia-standards-stage" clipPathUnits="objectBoundingBox">
            <path d="M 0.032 0 H 0.655 Q 0.69 0 0.69 0.068 V 0.245 Q 0.69 0.315 0.728 0.315 H 0.968 Q 1 0.315 1 0.38 V 0.935 Q 1 1 0.968 1 H 0.305 Q 0.272 1 0.248 0.955 L 0.02 0.565 Q 0 0.525 0 0.465 V 0.065 Q 0 0 0.032 0 Z" />
          </clipPath>

          {/* Parallel bottom-left 45° diagonal floating charcoal seal card */}
          <clipPath id="qovia-standards-seal" clipPathUnits="objectBoundingBox">
            <path d="M 0.065 0.02 Q 0 0 0 0.095 V 0.91 Q 0 1 0.09 1 H 0.905 Q 1 1 0.95 0.915 L 0.135 0.065 Q 0.105 0.032 0.065 0.02 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <DirectionalReveal direction="left" distance={24}>
              <div className="inline-flex items-center gap-3">
                <span className="rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
                  Why QOVIA
                </span>
                <span className="text-[12px] font-semibold text-[#6E7570]">
                  Standards &amp; Engineering
                </span>
              </div>
            </DirectionalReveal>
            <SplitHeadline
              as="h2"
              text="Built on accuracy, calm focus, and honest standards."
              highlightWord="honest"
              delay={0.08}
              className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.06] text-[#1B201C]"
            />
          </div>

          <DirectionalReveal direction="right" distance={24} delay={0.12}>
            <p className="text-[15px] text-[#6E7570] max-w-sm leading-relaxed">
              Every detail of QOVIA—from deduplicated question banks to zero-ad typography—is crafted for serious exam preparation.
            </p>
          </DirectionalReveal>
        </div>

        {/* ============================================================
            DESKTOP MIRRORED SCULPTURAL CUTOUT STAGE (lg: 1024px+)
           ============================================================ */}
        <DirectionalReveal direction="bottom" delay={0.14} distance={34} className="hidden lg:block mt-12">
          <div className="relative w-full h-[430px] xl:h-[460px]">
            {/* Top-Right Carved Sage Pill Block (fits cleanly inside the top-right concave notch) */}
            <div className="absolute top-0 right-0 w-[29.5%] h-[28%] z-20 flex flex-col justify-between pl-4 pb-3">
              <div className="h-full rounded-[24px] glass-sage text-white px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E7EEE2]">
                    QOVIA PLEDGE
                  </p>
                  <p className="text-[15px] font-bold leading-snug mt-0.5">
                    Zero Ads · Zero Duplicates
                  </p>
                </div>
                <a
                  href="/about"
                  aria-label="Read about QOVIA standards"
                  className="w-10 h-10 rounded-full bg-white text-[#1B201C] flex items-center justify-center shrink-0 hover:rotate-45 transition-transform duration-300 shadow-md"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Main Sculptural Masked Panoramic Visual */}
            <div
              style={{ clipPath: "url(#qovia-standards-stage)" }}
              className="absolute inset-0 w-full h-full bg-[#E7EEE2] overflow-hidden"
            >
              <Image
                src="/images/edu-mastery-banner.jpg"
                alt="QOVIA structured mastery analytics and exam textbooks"
                fill
                quality={84}
                sizes="1200px"
                className="object-cover object-center hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B201C]/28 via-transparent to-transparent pointer-events-none" />

              {/* Bottom-Right Floating Glass Caption */}
              <div className="absolute bottom-5 right-6 inline-flex items-center gap-2 rounded-full glass-pill px-4 py-2 text-[12px] font-bold text-[#1B201C]">
                <span className="w-2 h-2 rounded-full bg-[#6B7D5C]" />
                Structured Mastery · Honest Provenance
              </div>
            </div>

            {/* Bottom-Left 45° Diagonal Chamfered Charcoal Quality Seal Card */}
            <div
              style={{ clipPath: "url(#qovia-standards-seal)" }}
              className="absolute bottom-0 left-0 w-[26.5%] h-[42%] z-20 bg-[#1B201C] text-white overflow-hidden"
            >
              <div className="absolute inset-0 bg-qovia-dots-dark opacity-70" />
              <div className="relative h-full p-5 flex flex-col justify-end">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#A8BC97]">
                  AUDIT VERIFIED
                </span>
                <p className="mt-1 text-[16px] font-extrabold leading-tight text-white max-w-[175px]">
                  2-in-a-Row Mistake Clearing
                </p>
              </div>
            </div>
          </div>
        </DirectionalReveal>

        {/* ============================================================
            MOBILE & TABLET RESPONSIVE STAGE (< 1024px)
           ============================================================ */}
        <DirectionalReveal direction="bottom" delay={0.12} distance={28} className="lg:hidden mt-8 space-y-3.5">
          <div className="rounded-[24px] glass-card p-2">
            <div className="relative rounded-[18px] overflow-hidden aspect-[16/9] bg-[#E7EEE2]">
              <Image
                src="/images/edu-mastery-banner.jpg"
                alt="QOVIA structured mastery analytics and exam textbooks"
                fill
                quality={80}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-[20px] glass-sage text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E7EEE2]">
                  QOVIA PLEDGE
                </p>
                <p className="text-[14px] font-bold mt-0.5">Zero Ads · Zero Duplicates</p>
              </div>
              <a
                href="/about"
                aria-label="Read about QOVIA"
                className="w-8 h-8 rounded-full bg-white text-[#1B201C] flex items-center justify-center shrink-0"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="rounded-[20px] bg-[#1B201C] text-white px-4 py-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A8BC97]">
                AUDIT VERIFIED
              </p>
              <p className="text-[14px] font-bold mt-0.5">2-in-a-Row Mistake Clearing</p>
            </div>
          </div>
        </DirectionalReveal>

        {/* ============================================================
            6 SCULPTURAL CORNER-NOTCHED PILLAR CARDS
           ============================================================ */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <DirectionalReveal
                key={item.title}
                direction={item.dir}
                delay={0.05 * idx}
                distance={34}
              >
                <div className="group relative h-full rounded-[26px] glass-card p-6 sm:p-7 hover:-translate-y-1 hover:shadow-[0_24px_55px_-20px_rgba(107,125,92,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden">
                  {/* Sculpted Top-Right Architectural Index Tab */}
                  <div className="absolute top-0 right-0 rounded-bl-[22px] bg-[#F2F3F5] border-l border-b border-[#E2E5E1] px-3.5 py-2 flex items-center gap-2">
                    <span className="text-[11px] font-extrabold tabular-nums text-[#6E7570]">
                      {item.num}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#6B7D5C] text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="pr-20">
                    <span className="inline-flex rounded-full bg-[#6B7D5C]/12 text-[#6B7D5C] px-2.5 py-1 text-[11px] font-bold">
                      {item.badge}
                    </span>
                    <h3 className="mt-4 text-[18px] sm:text-[19px] font-bold tracking-[-0.025em] text-[#1B201C]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-[14.5px] text-[#6E7570] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </DirectionalReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
