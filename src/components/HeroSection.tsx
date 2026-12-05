"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import qoviaLive from "@/data/qovia-live.json";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import {
  DirectionalReveal,
  MagneticButton,
  PREMIUM_EASE,
} from "./MotionPrimitives";

const DEMO_QUESTION = {
  exam: "MDCAT · Biology",
  topic: "Cell Biology · Sindh Textbook Ch. 4",
  question:
    "Which organelle is primarily responsible for ATP synthesis via oxidative phosphorylation?",
  options: [
    { key: "A", text: "Golgi Apparatus" },
    { key: "B", text: "Mitochondria" },
    { key: "C", text: "Smooth Endoplasmic Reticulum" },
    { key: "D", text: "Lysosome" },
  ],
  correctIndex: 1,
  explanation:
    "Mitochondria house the electron transport chain and ATP synthase along their inner cristae membrane, generating the majority of cellular ATP.",
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], [-14, 18]);
  const [selected, setSelected] = useState<number | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-x-clip bg-[#F2F3F5]"
    >
      {/* Hidden SVG ClipPath Definitions for Exact Wacaco L-Shape + 45° Diagonal Corner Cutout */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          {/* Main continuous L-shaped viewport with concave inner corner & bottom-right 45° chamfer */}
          <clipPath id="qovia-wacaco-l-shape" clipPathUnits="objectBoundingBox">
            <path d="M 0.515 0 H 0.968 Q 1 0 1 0.052 V 0.485 Q 1 0.525 0.976 0.558 L 0.692 0.962 Q 0.668 1 0.63 1 H 0.032 Q 0 1 0 0.948 V 0.495 Q 0 0.442 0.034 0.442 H 0.442 Q 0.482 0.442 0.482 0.388 V 0.052 Q 0.482 0 0.515 0 Z" />
          </clipPath>

          {/* Parallel bottom-right 45° diagonal corner cutout card */}
          <clipPath id="qovia-wacaco-corner-card" clipPathUnits="objectBoundingBox">
            <path d="M 0.935 0.02 Q 1 0 1 0.095 V 0.91 Q 1 1 0.91 1 H 0.095 Q 0 1 0.05 0.915 L 0.865 0.065 Q 0.895 0.032 0.935 0.02 Z" />
          </clipPath>

          {/* Mobile sculptural photo with exact 45° bottom-right diagonal notch */}
          <clipPath id="qovia-wacaco-mobile-main" clipPathUnits="objectBoundingBox">
            <path d="M 0.065 0 H 0.935 Q 1 0 1 0.075 V 0.43 Q 1 0.485 0.962 0.528 L 0.575 0.955 Q 0.54 1 0.485 1 H 0.065 Q 0 1 0 0.925 V 0.075 Q 0 0 0.065 0 Z" />
          </clipPath>

          {/* Mobile parallel bottom-right 45° diagonal floating corner card */}
          <clipPath id="qovia-wacaco-mobile-corner" clipPathUnits="objectBoundingBox">
            <path d="M 0.915 0.03 Q 1 0 1 0.11 V 0.89 Q 1 1 0.89 1 H 0.12 Q 0 1 0.07 0.895 L 0.84 0.08 Q 0.875 0.045 0.915 0.03 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            TABLET & DESKTOP WACACO SCULPTURAL L-SHAPED HERO (md: 768px+)
           ============================================================ */}
        <div className="hidden md:block relative w-full h-[500px] lg:h-[640px] xl:h-[680px]">
          {/* TOP-LEFT CARVED EDITORIAL BLOCK (occupies the L-shape cutout cleanly) */}
          <div className="absolute top-0 left-0 w-[46.5%] h-[42.5%] z-20 flex flex-col justify-between pr-4 lg:pr-6 pb-3 lg:pb-4">
            {/* Oversized Condensed Brand Lockup: QOVIA | PREP v1 */}
            <DirectionalReveal direction="top" delay={0.04} distance={22}>
              <div className="flex items-center gap-3.5 lg:gap-5">
                <h1 className="text-[52px] lg:text-[76px] xl:text-[86px] font-black tracking-[-0.06em] leading-[0.88] text-[#1B201C] select-none">
                  QOVIA
                </h1>
                <span className="h-11 lg:h-16 w-[2px] bg-[#1B201C]/25 shrink-0" />
                <div className="flex flex-col leading-none">
                  <span className="text-[13px] lg:text-[19px] font-bold tracking-[0.14em] uppercase text-[#6B7D5C]">
                    PREP
                  </span>
                  <span className="text-[30px] lg:text-[44px] font-extrabold tracking-[-0.04em] text-[#6B7D5C] leading-[0.88] mt-0.5 lg:mt-1 tabular-nums">
                    v1
                  </span>
                </div>
              </div>
            </DirectionalReveal>

            {/* Signature Mini-Thumbnail + Tight Copy + Pill Buttons Row */}
            <DirectionalReveal direction="left" delay={0.14} distance={28}>
              <div className="flex items-center gap-3 lg:gap-4 mt-2 lg:mt-4">
                {/* Rounded-square close-up thumbnail */}
                <div className="relative w-[76px] h-[76px] lg:w-[108px] lg:h-[108px] rounded-[18px] lg:rounded-[22px] overflow-hidden border border-[#E2E5E1] bg-[#E7EEE2] shrink-0 shadow-[0_14px_30px_-14px_rgba(27,32,28,0.22)]">
                  <Image
                    src="/images/edu-mcq-books.jpg"
                    alt="QOVIA verified exam preparation books"
                    fill
                    sizes="110px"
                    quality={82}
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] lg:text-[14.5px] leading-[1.42] lg:leading-[1.48] text-[#6E7570] max-w-[330px]">
                    Prepare smarter for{" "}
                    <strong className="text-[#1B201C]">
                      MDCAT, ECAT, NUST, FPSC, SPSC &amp; Boards
                    </strong>{" "}
                    with {qoviaLive.stats.totalMcqs.toLocaleString()}+ verified MCQs &amp; adaptive mocks.
                  </p>

                  {/* Wacaco-exact Pill Action Bar */}
                  <div
                    id="hero-cta-group"
                    className="mt-2.5 lg:mt-3.5 flex items-center gap-1.5 lg:gap-2"
                  >
                    <MagneticButton
                      href="#download"
                      className="inline-flex items-center justify-center rounded-full border border-[#1B201C]/30 bg-white/80 hover:bg-[#1B201C] hover:text-white text-[#1B201C] text-[10.5px] lg:text-[12px] font-bold uppercase tracking-[0.08em] px-3 lg:px-4 py-2 lg:py-2.5 transition-colors whitespace-nowrap"
                    >
                      START FREE
                    </MagneticButton>
                    <MagneticButton
                      href="#exams"
                      className="inline-flex items-center justify-center rounded-full border border-[#1B201C]/30 bg-white/80 hover:bg-[#6B7D5C] hover:border-[#6B7D5C] hover:text-white text-[#1B201C] text-[10.5px] lg:text-[12px] font-bold uppercase tracking-[0.08em] px-3 lg:px-4 py-2 lg:py-2.5 transition-colors whitespace-nowrap"
                    >
                      EXPLORE EXAMS
                    </MagneticButton>
                    <MagneticButton
                      href="#download"
                      className="inline-flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#6B7D5C] hover:bg-[#5b6c4e] text-white shadow-md transition-transform hover:rotate-45 shrink-0"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </DirectionalReveal>
          </div>

          {/* CONTINUOUS SINGLE L-SHAPED CINEMATIC PHOTOGRAPH VIEWPORT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: PREMIUM_EASE }}
            style={{ clipPath: "url(#qovia-wacaco-l-shape)" }}
            className="absolute inset-0 w-full h-full bg-[#1B201C] overflow-hidden"
          >
            <motion.div
              style={{ y: mediaY }}
              className="absolute inset-x-0 -top-[6%] w-full h-[112%]"
            >
              <Image
                src="/images/hero-wacaco-scene.jpg"
                alt="Calm editorial exam preparation study session on tablet and sage notebook"
                fill
                priority
                quality={85}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Subtle warm-charcoal editorial vignette */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1B201C]/55 via-transparent to-[#1B201C]/15 pointer-events-none" />

            {/* Bottom-Left Floating Glass Metric Tag inside the sweeping L-shape */}
            <div className="absolute bottom-6 left-6 z-10 flex items-center gap-3">
              <div className="rounded-full bg-[#1B201C]/72 backdrop-blur-xl border border-white/18 text-white px-4 py-2 text-[12.5px] font-semibold inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#8FA37E] animate-pulse" />
                <span className="tabular-nums">
                  {qoviaLive.stats.totalMcqs.toLocaleString()}+ Verified MCQs
                </span>
              </div>
              <div className="rounded-full bg-white/86 backdrop-blur-xl border border-white/60 text-[#1B201C] px-4 py-2 text-[12.5px] font-bold inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6B7D5C]" />
                40/30/20/10 Adaptive
              </div>
            </div>
          </motion.div>

          {/* BOTTOM-RIGHT 45° DIAGONAL CORNER CUTOUT CARD (Wacaco signature notch!) */}
          <motion.div
            initial={{ opacity: 0, x: 26, y: 26 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.25, duration: 0.75, ease: PREMIUM_EASE }}
            style={{ clipPath: "url(#qovia-wacaco-corner-card)" }}
            className="absolute bottom-0 right-0 w-[32%] h-[44%] z-20 bg-[#252B26] overflow-hidden group cursor-pointer"
          >
            <Image
              src="/images/hero-wacaco-corner.jpg"
              alt="QOVIA matte sage-olive mobile device macro"
              fill
              quality={85}
              sizes="420px"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B201C]/70 via-transparent to-transparent" />
            <a
              href="#showcase"
              className="absolute bottom-4 right-5 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-md text-[#1B201C] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-wider shadow-lg hover:bg-[#6B7D5C] hover:text-white transition-colors"
            >
              App Preview
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* ============================================================
            MOBILE SCULPTURAL WACACO HERO (< 768px) — SAME VISUAL DNA!
           ============================================================ */}
        <div className="md:hidden space-y-5">
          {/* Borderless Editorial Lockup matching Desktop */}
          <div className="px-0.5">
            <div className="flex items-center gap-3.5">
              <h1 className="text-[48px] sm:text-[60px] font-black tracking-[-0.06em] leading-[0.88] text-[#1B201C]">
                QOVIA
              </h1>
              <span className="h-11 sm:h-14 w-[2px] bg-[#1B201C]/22 shrink-0" />
              <div className="flex flex-col leading-none">
                <span className="text-[12px] sm:text-[14px] font-bold tracking-[0.14em] uppercase text-[#6B7D5C]">
                  PREP
                </span>
                <span className="text-[28px] sm:text-[34px] font-extrabold text-[#6B7D5C] leading-[0.88] mt-0.5 tabular-nums">
                  v1
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <div className="relative w-20 h-20 rounded-[18px] overflow-hidden border border-[#E2E5E1] bg-[#E7EEE2] shrink-0 shadow-sm">
                <Image
                  src="/images/edu-mcq-books.jpg"
                  alt="QOVIA verified exam preparation books"
                  fill
                  sizes="84px"
                  quality={80}
                  className="object-cover"
                />
              </div>
              <p className="text-[13px] sm:text-[14.5px] leading-[1.48] text-[#6E7570]">
                Prepare smarter for{" "}
                <strong className="text-[#1B201C]">
                  MDCAT, ECAT, NUST, FPSC, SPSC &amp; Boards
                </strong>{" "}
                with {qoviaLive.stats.totalMcqs.toLocaleString()}+ verified MCQs.
              </p>
            </div>

            {/* Wacaco-exact Pill Action Row on Mobile */}
            <div
              id="hero-cta-group-mobile"
              className="mt-4 flex items-center gap-2"
            >
              <a
                href="#download"
                className="flex-1 inline-flex items-center justify-center rounded-full border border-[#1B201C]/30 bg-white/85 text-[#1B201C] text-[11.5px] font-bold uppercase tracking-[0.08em] px-3.5 py-2.5 whitespace-nowrap"
              >
                START FREE
              </a>
              <a
                href="#exams"
                className="flex-1 inline-flex items-center justify-center rounded-full border border-[#1B201C]/30 bg-white/85 text-[#1B201C] text-[11.5px] font-bold uppercase tracking-[0.08em] px-3.5 py-2.5 whitespace-nowrap"
              >
                EXPLORE EXAMS
              </a>
              <a
                href="#download"
                aria-label="Start QOVIA Free"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#6B7D5C] text-white shadow-md shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Single Sculptural 45° Diagonal-Notched Cinematic Stage + Parallel Corner Card */}
          <div className="relative w-full h-[300px] sm:h-[370px]">
            {/* Main Cinematic Study Photo with 45° Bottom-Right Chamfer */}
            <div
              style={{ clipPath: "url(#qovia-wacaco-mobile-main)" }}
              className="absolute inset-0 w-full h-full bg-[#1B201C] overflow-hidden"
            >
              <Image
                src="/images/hero-wacaco-scene.jpg"
                alt="Calm editorial exam preparation study session"
                fill
                priority
                quality={82}
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B201C]/55 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-3.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B201C]/78 backdrop-blur-md border border-white/15 text-white px-3 py-1.5 text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8FA37E]" />
                  {qoviaLive.stats.totalMcqs.toLocaleString()}+ Verified MCQs
                </span>
              </div>
            </div>

            {/* Parallel 45° Diagonal Corner Device Card */}
            <div
              style={{ clipPath: "url(#qovia-wacaco-mobile-corner)" }}
              className="absolute bottom-0 right-0 w-[44%] h-[49%] z-20 bg-[#252B26] overflow-hidden"
            >
              <Image
                src="/images/hero-wacaco-corner.jpg"
                alt="QOVIA matte sage-olive device macro"
                fill
                quality={82}
                sizes="200px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B201C]/70 via-transparent to-transparent" />
              <a
                href="#showcase"
                className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 text-[#1B201C] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow"
              >
                Preview
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* ============================================================
            COMPACT INTERACTIVE LIVE MCQ BAR RIGHT BELOW THE SCULPTURAL HERO
           ============================================================ */}
        <DirectionalReveal direction="bottom" delay={0.18} distance={32} className="mt-6 sm:mt-8">
          <div className="rounded-[26px] sm:rounded-[30px] glass-card p-5 sm:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
              {/* Left Question & Source */}
              <div className="lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6B7D5C]/12 text-[#6B7D5C] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                    Try Live MCQ Engine
                  </span>
                  <button
                    type="button"
                    onClick={() => setBookmarked((b) => !b)}
                    aria-label="Bookmark question"
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      bookmarked
                        ? "bg-[#D97706]/10 border-[#D97706]/30 text-[#D97706]"
                        : "bg-[#F2F3F5] border-[#E2E5E1] text-[#6E7570] hover:text-[#1B201C]"
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
                  </button>
                </div>
                <p className="mt-2 text-[12px] font-medium text-[#6E7570]">
                  {DEMO_QUESTION.exam} · {DEMO_QUESTION.topic}
                </p>
                <h2 className="mt-2 text-[17px] sm:text-[19px] font-bold text-[#1B201C] leading-snug">
                  {DEMO_QUESTION.question}
                </h2>
              </div>

              {/* Right 2x2 Interactive Options + Instant Explanation */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DEMO_QUESTION.options.map((opt, idx) => {
                    const isPicked = selected === idx;
                    const isCorrect = idx === DEMO_QUESTION.correctIndex;
                    const hasAnswered = selected !== null;

                    let style =
                      "bg-[#F8F9F8] border-[#E2E5E1] text-[#1B201C] hover:border-[#6B7D5C] hover:bg-white";
                    if (hasAnswered) {
                      if (isCorrect) {
                        style = "bg-[#2E7D32]/10 border-[#2E7D32] text-[#1B201C]";
                      } else if (isPicked && !isCorrect) {
                        style = "bg-[#C62828]/10 border-[#C62828] text-[#1B201C]";
                      } else {
                        style =
                          "bg-[#F8F9F8] border-[#E2E5E1] text-[#6E7570] opacity-70";
                      }
                    }

                    return (
                      <motion.button
                        key={opt.key}
                        type="button"
                        whileTap={{ scale: 0.985 }}
                        onClick={() => setSelected(idx)}
                        className={`w-full flex items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-[13.5px] font-medium transition-all cursor-pointer ${style}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-lg text-[11.5px] font-bold flex items-center justify-center shrink-0 ${
                              hasAnswered && isCorrect
                                ? "bg-[#2E7D32] text-white"
                                : hasAnswered && isPicked && !isCorrect
                                ? "bg-[#C62828] text-white"
                                : "bg-white border border-[#E2E5E1] text-[#6E7570]"
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="truncate">{opt.text}</span>
                        </div>

                        {hasAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        )}
                        {hasAnswered && isPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 text-[#C62828] shrink-0" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {selected !== null && (
                    <motion.div
                      key="explanation"
                      initial={{ opacity: 0, height: 0, y: 6 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: PREMIUM_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 rounded-2xl bg-[#6B7D5C]/10 border border-[#6B7D5C]/25 p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-bold text-[#6B7D5C]">
                            {selected === DEMO_QUESTION.correctIndex
                              ? "Correct · +1 Mastery Level"
                              : "Saved to Mistakes Queue (clears after 2 in a row)"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelected(null)}
                            className="text-[11.5px] font-semibold text-[#6E7570] hover:text-[#1B201C] underline shrink-0 cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#1B201C]">
                          {DEMO_QUESTION.explanation}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </DirectionalReveal>
      </div>
    </section>
  );
}
