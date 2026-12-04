"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import qoviaLive from "@/data/qovia-live.json";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Flame,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import {
  DirectionalReveal,
  MagneticButton,
  PREMIUM_EASE,
  SplitHeadline,
  TiltCard,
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

  const bgY = useTransform(scrollYProgress, [0, 1], [-16, 16]);
  const [selected, setSelected] = useState<number | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-x-clip bg-[#F2F3F5] bg-qovia-dots"
    >
      {/* Subtle Sage Ambient Mesh Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[460px] rounded-full bg-gradient-to-b from-[#6B7D5C]/16 via-[#7D8F6D]/8 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 w-[360px] h-[360px] rounded-full bg-[#6B7D5C]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            ARCHITECTURAL L-SHAPED BENTO CUTOUT HERO (QOVIA SAGE PALETTE)
           ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* TOP-LEFT CARVED EDITORIAL BLOCK (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-[28px] sm:rounded-[34px] glass-card p-6 sm:p-8 flex flex-col justify-between h-full">
              <div>
                {/* Wacaco-style Brand Lockup + Vertical Divider + Stacked Badge */}
                <DirectionalReveal direction="top" delay={0.04} distance={20}>
                  <div className="inline-flex items-center gap-3 pb-5 border-b border-[#E2E5E1]/90 w-full">
                    <span className="text-[13px] font-extrabold tracking-[0.14em] uppercase text-[#1B201C]">
                      QOVIA
                    </span>
                    <span className="h-5 w-[1.5px] bg-[#6B7D5C]/40" />
                    <div className="flex flex-col leading-tight">
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B7D5C]">
                        Adaptive Exam Prep
                      </span>
                      <span className="text-[11px] font-medium text-[#6E7570]">
                        Pakistan · Free Early Access
                      </span>
                    </div>
                  </div>
                </DirectionalReveal>

                {/* Kinetic Display Headline */}
                <SplitHeadline
                  as="h1"
                  text="Prepare Smarter. Practice Better. Achieve More."
                  highlightWord="More."
                  delay={0.1}
                  className="mt-5 text-[34px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.04em] leading-[1.04] text-[#1B201C]"
                />
              </div>

              {/* Signature Mini-Thumbnail + Copy + Pill CTA Sub-Row */}
              <div className="mt-6 pt-5 border-t border-[#E2E5E1]/80">
                <DirectionalReveal direction="left" delay={0.22} distance={26}>
                  <div className="flex items-start gap-4">
                    {/* Rounded-square mini education thumbnail */}
                    <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden border border-[#E2E5E1] bg-[#E7EEE2] shrink-0 shadow-sm">
                      <Image
                        src="/images/edu-mcq-books.jpg"
                        alt="QOVIA verified exam preparation books"
                        fill
                        sizes="88px"
                        quality={80}
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[13.5px] sm:text-[14px] text-[#6E7570] leading-relaxed">
                        <strong className="text-[#1B201C]">
                          {qoviaLive.stats.totalMcqs.toLocaleString()}+ verified MCQs
                        </strong>{" "}
                        across MDCAT, ECAT, NUST, FPSC, SPSC, STS &amp; ECP with adaptive revision.
                      </p>
                    </div>
                  </div>
                </DirectionalReveal>

                {/* Action Pill Bar with Circular ↗ Arrow Micro-Interaction */}
                <div
                  id="hero-cta-group"
                  className="mt-5 flex flex-wrap items-center gap-2.5"
                >
                  <DirectionalReveal direction="left" delay={0.3} distance={24} className="flex-1 sm:flex-none">
                    <MagneticButton
                      href="#download"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#6B7D5C] hover:bg-[#5d6e4f] text-white font-semibold pl-5 pr-2 py-2 text-[14px] shadow-[0_14px_30px_-10px_rgba(107,125,92,0.6)] transition-all group"
                    >
                      <span>Start Free</span>
                      <span className="w-8 h-8 rounded-full bg-white text-[#1B201C] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </MagneticButton>
                  </DirectionalReveal>

                  <DirectionalReveal direction="right" delay={0.34} distance={24} className="flex-1 sm:flex-none">
                    <MagneticButton
                      href="#exams"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#F2F3F5] hover:bg-white border border-[#E2E5E1] text-[#1B201C] font-semibold px-5 py-3 text-[14px] transition-all"
                    >
                      Explore Exams
                    </MagneticButton>
                  </DirectionalReveal>
                </div>
              </div>
            </div>
          </div>

          {/* TOP-RIGHT SCULPTED MEDIA VIEWPORT (7 cols) */}
          <DirectionalReveal
            direction="right"
            delay={0.16}
            distance={44}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="relative h-full min-h-[300px] sm:min-h-[420px] rounded-[28px] sm:rounded-[34px] glass-card p-2 sm:p-2.5 flex flex-col">
              <div className="relative flex-1 rounded-[22px] sm:rounded-[26px] overflow-hidden bg-[#E7EEE2] min-h-[280px] sm:min-h-[395px]">
                <motion.div
                  style={{ y: bgY }}
                  className="absolute inset-x-0 -top-[10%] w-full h-[120%]"
                >
                  <Image
                    src="/images/hero-app-showcase.jpg"
                    alt="QOVIA calm minimalist exam prep app showcase"
                    fill
                    priority
                    quality={82}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </motion.div>

                {/* Subtle top & bottom framing scrims */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B201C]/16 via-transparent to-transparent pointer-events-none" />

                {/* Top-Left Floating Streak Chip inside viewport */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-2 rounded-2xl glass-pill px-3 py-2">
                  <span className="w-7 h-7 rounded-xl bg-[#D97706]/14 text-[#D97706] flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[10px] font-medium text-[#6E7570]">Active Streak</p>
                    <p className="text-[12.5px] font-bold text-[#1B201C] tabular-nums">14 Days</p>
                  </div>
                </div>

                {/* Bottom-Left Floating Daily Goal Pill */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-2xl glass-pill px-3 py-2">
                    <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-[#6B7D5C] text-white shrink-0">
                      <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] sm:text-[11px] font-medium text-[#6E7570]">
                        Daily Goal Progress
                      </p>
                      <p className="text-[12px] sm:text-[13.5px] font-bold text-[#1B201C] tabular-nums">
                        42 / 50 MCQs · 84%
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full glass-dark text-white px-3.5 py-2 text-[12px] font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-[#A8BC97]" />
                    40/30/20/10 Adaptive
                  </div>
                </div>
              </div>
            </div>
          </DirectionalReveal>

          {/* BOTTOM-LEFT SWEEPING SAGE-OLIVE ARCHITECTURAL STRIP (7 cols — completes the L-shape!) */}
          <DirectionalReveal
            direction="left"
            delay={0.22}
            distance={40}
            className="lg:col-span-7"
          >
            <div className="h-full rounded-[28px] sm:rounded-[34px] glass-sage text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -bottom-14 w-56 h-56 rounded-full bg-white/10 blur-2xl"
              />

              <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/18">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E7EEE2]">
                    Live Platform Snapshot
                  </span>
                  <h2 className="mt-3 text-xl sm:text-2xl font-bold tracking-[-0.03em] text-white">
                    Built for deep focus. Zero ads, zero noise.
                  </h2>
                </div>
                <a
                  href="#showcase"
                  className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full bg-white text-[#1B201C] hover:bg-[#F2F3F5] font-semibold px-4 py-2 text-[13px] transition-colors shrink-0"
                >
                  App Preview
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* 4 Live Synced Metrics inside the Sage Bento Band */}
              <div className="relative mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {[
                  {
                    val: `${qoviaLive.stats.totalMcqs.toLocaleString()}+`,
                    label: "Verified MCQs",
                  },
                  {
                    val: `${qoviaLive.stats.examCategories}`,
                    label: "Exam Categories",
                  },
                  {
                    val: `${qoviaLive.stats.writingLessons}`,
                    label: "Writing Lessons",
                  },
                  {
                    val: `${qoviaLive.stats.educationBoards}`,
                    label: "Pakistani Boards",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-[#637454]/80 border border-white/15 px-3.5 py-3"
                  >
                    <p className="text-xl sm:text-2xl font-extrabold text-white tabular-nums tracking-[-0.03em]">
                      {stat.val}
                    </p>
                    <p className="mt-0.5 text-[11.5px] font-medium text-[#E7EEE2]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </DirectionalReveal>

          {/* BOTTOM-RIGHT SCULPTED INTERACTIVE CUTOUT CARD (5 cols — Live MCQ!) */}
          <DirectionalReveal
            direction="right"
            delay={0.28}
            distance={40}
            className="lg:col-span-5"
          >
            <TiltCard className="h-full">
              <div className="h-full rounded-[28px] sm:rounded-[34px] glass-card p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  {/* Card top bar */}
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#E2E5E1]">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6B7D5C]/12 text-[#6B7D5C] px-2.5 py-0.5 text-[11px] font-bold">
                        TRY LIVE MCQ
                      </span>
                      <p className="text-[11.5px] font-medium text-[#6E7570] mt-1">
                        {DEMO_QUESTION.exam} · {DEMO_QUESTION.topic}
                      </p>
                    </div>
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

                  {/* Question text */}
                  <h3 className="mt-3.5 text-[15px] font-semibold text-[#1B201C] leading-snug">
                    {DEMO_QUESTION.question}
                  </h3>

                  {/* Clickable options */}
                  <div className="mt-3.5 space-y-2">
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
                          className={`w-full flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left text-[13.5px] font-medium transition-all cursor-pointer ${style}`}
                        >
                          <div className="flex items-center gap-2.5">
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
                            <span>{opt.text}</span>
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
                </div>

                {/* Instant Explanation Reveal */}
                <AnimatePresence mode="wait">
                  {selected !== null ? (
                    <motion.div
                      key="explanation"
                      initial={{ opacity: 0, height: 0, y: 6 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: PREMIUM_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3.5 rounded-2xl bg-[#6B7D5C]/10 border border-[#6B7D5C]/25 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-bold text-[#6B7D5C]">
                            {selected === DEMO_QUESTION.correctIndex
                              ? "Correct · +1 Mastery Level"
                              : "Saved to Mistakes Queue (clears after 2 in a row)"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelected(null)}
                            className="text-[11px] font-semibold text-[#6E7570] hover:text-[#1B201C] underline shrink-0 cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                        <p className="mt-1 text-[12px] leading-relaxed text-[#1B201C]">
                          {DEMO_QUESTION.explanation}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="hint"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-3.5 text-center text-[11.5px] text-[#6E7570]"
                    >
                      Tap an option above to test QOVIA&apos;s instant feedback
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </TiltCard>
          </DirectionalReveal>
        </div>
      </div>
    </section>
  );
}
