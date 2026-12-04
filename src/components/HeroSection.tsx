"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import qoviaLive from "@/data/qovia-live.json";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Flame,
  Play,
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
  question: "Which organelle is primarily responsible for ATP synthesis via oxidative phosphorylation?",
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

  const bgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const floatLeftY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const floatRightY = useTransform(scrollYProgress, [0, 1], [0, -55]);

  const [selected, setSelected] = useState<number | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-16 sm:pt-36 sm:pb-28 overflow-x-clip bg-qovia-dots"
    >
      {/* Ambient 2026 Liquid Glass Mesh Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full bg-gradient-to-b from-[#6B7D5C]/18 via-[#8FA37E]/10 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] -left-24 w-[360px] h-[360px] rounded-full bg-[#6B7D5C]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] -right-24 w-[380px] h-[380px] rounded-full bg-[#8FA37E]/14 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top-to-bottom staggered editorial header */}
        <div className="max-w-4xl mx-auto text-center">
          <DirectionalReveal direction="top" delay={0.05} distance={24}>
            <div className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 sm:px-4 mb-5 sm:mb-7 max-w-full">
              <span className="flex h-2 w-2 rounded-full bg-[#6B7D5C] animate-pulse shrink-0" />
              <span className="text-[12px] sm:text-[13px] font-semibold tracking-tight text-[#1B201C] whitespace-nowrap">
                <span className="sm:hidden">Adaptive Exam Prep · Pakistan</span>
                <span className="hidden sm:inline">
                  Adaptive Exam Preparation · Built for Pakistan
                </span>
              </span>
              <span className="inline-flex items-center rounded-full bg-[#6B7D5C]/14 text-[#6B7D5C] px-2 py-0.5 text-[10.5px] sm:text-[11px] font-bold shrink-0">
                Free Access
              </span>
            </div>
          </DirectionalReveal>

          <SplitHeadline
            as="h1"
            text="Prepare Smarter. Practice Better. Achieve More."
            highlightWord="More."
            delay={0.12}
            className="text-[34px] sm:text-6xl lg:text-[70px] font-bold sm:font-extrabold tracking-[-0.035em] sm:tracking-[-0.045em] leading-[1.08] sm:leading-[1.03] text-[#1B201C] px-1 sm:px-0"
          />

          <DirectionalReveal direction="bottom" delay={0.28} distance={24}>
            <p className="mt-3.5 sm:mt-5 text-[15px] sm:text-lg lg:text-xl text-[#6E7570] max-w-[340px] sm:max-w-2xl mx-auto leading-[1.58] sm:leading-relaxed">
              One calm, distraction-free platform for Pakistani students preparing for{" "}
              <span className="text-[#1B201C] font-semibold">
                MDCAT, ECAT, NUST NET, FPSC, SPSC, STS, ECP &amp; Board Exams
              </span>
              .
            </p>
          </DirectionalReveal>

          {/* 3 Honest Value Bullets */}
          <DirectionalReveal direction="bottom" delay={0.34} distance={20}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] sm:text-[14px] font-medium text-[#1B201C]">
              {[
                `${qoviaLive.stats.totalMcqs.toLocaleString()}+ verified MCQs`,
                "Adaptive 40/30/20/10 revision",
                `Timed mocks & ${qoviaLive.stats.writingLessons} writing lessons`,
              ].map((pt) => (
                <span key={pt} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6B7D5C] shrink-0" />
                  <span>{pt}</span>
                </span>
              ))}
            </div>
          </DirectionalReveal>

          {/* Left + Right directional CTA pair */}
          <div
            id="hero-cta-group"
            className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-md sm:max-w-none mx-auto"
          >
            <DirectionalReveal direction="left" delay={0.42} distance={34} className="w-full sm:w-auto">
              <MagneticButton
                href="#download"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#6B7D5C] hover:bg-[#5d6e4f] text-white font-semibold px-7 py-3.5 sm:py-4 text-[15px] shadow-[0_14px_30px_-10px_rgba(107,125,92,0.6)] transition-all"
              >
                Start Practicing Free
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </DirectionalReveal>

            <DirectionalReveal direction="right" delay={0.46} distance={34} className="w-full sm:w-auto">
              <MagneticButton
                href="#exams"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full glass-pill hover:bg-white text-[#1B201C] font-semibold px-7 py-3.5 sm:py-4 text-[15px] transition-all"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#6B7D5C]/14 text-[#6B7D5C]">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                Explore Exams
              </MagneticButton>
            </DirectionalReveal>
          </div>
        </div>

        {/* Hero Visual Stage: Generated Editorial Image + Interactive Live MCQ Card + Floating Parallax Badges */}
        <div className="relative mt-16 sm:mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Editorial Visual Stage (7 cols) */}
            <DirectionalReveal
              direction="left"
              delay={0.22}
              distance={56}
              className="lg:col-span-7 relative"
            >
              <div className="relative rounded-[26px] sm:rounded-[34px] overflow-hidden glass-card p-2 sm:p-2.5">
                <div className="relative rounded-[20px] sm:rounded-[26px] overflow-hidden aspect-[16/10] bg-[#E7EEE2]">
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
                  {/* Subtle studio depth scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B201C]/12 via-transparent to-transparent pointer-events-none" />

                  {/* Bottom overlay bar inside hero visual */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 sm:gap-2.5 rounded-xl sm:rounded-2xl glass-pill px-2.5 py-1.5 sm:px-3.5 sm:py-2">
                      <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg sm:rounded-xl bg-[#6B7D5C] text-white shrink-0">
                        <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] sm:text-[11px] font-medium text-[#6E7570] leading-none">
                          Daily Goal
                        </p>
                        <p className="text-[12px] sm:text-[14px] font-bold text-[#1B201C] tabular-nums mt-0.5">
                          42 / 50 · 84%
                        </p>
                      </div>
                    </div>

                    <div className="hidden xs:inline-flex sm:inline-flex items-center gap-1.5 sm:gap-2 rounded-full glass-dark text-white px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-[12px] font-semibold">
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#A8BC97]" />
                      <span className="truncate">40/30/20/10 AI</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Parallax Streak Pill (Top-Left) */}
              <motion.div
                style={{ y: floatLeftY }}
                initial={{ opacity: 0, x: -30, y: -15 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.65, duration: 0.8, ease: PREMIUM_EASE }}
                className="hidden sm:flex items-center gap-3 absolute -top-5 -left-4 rounded-2xl bg-white border border-[#E2E5E1] px-4 py-3 shadow-[0_18px_40px_-14px_rgba(27,32,28,0.16)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D97706]/12 text-[#D97706] flex items-center justify-center">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#6E7570]">Active Streak</p>
                  <p className="text-[16px] font-bold text-[#1B201C] tabular-nums">
                    14 Days
                  </p>
                </div>
              </motion.div>
            </DirectionalReveal>

            {/* Right Interactive Live QOVIA MCQ Card (5 cols) */}
            <DirectionalReveal
              direction="right"
              delay={0.32}
              distance={56}
              className="lg:col-span-5 relative"
            >
              <motion.div style={{ y: cardY }}>
                <TiltCard>
                  <div className="rounded-[26px] sm:rounded-[28px] glass-card p-5 sm:p-6">
                    {/* Card top bar */}
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E5E1]">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6B7D5C]/12 text-[#6B7D5C] px-2.5 py-1 text-[11px] font-bold">
                          TRY LIVE MCQ
                        </span>
                        <p className="text-[12px] font-medium text-[#6E7570] mt-1.5">
                          {DEMO_QUESTION.exam} · {DEMO_QUESTION.topic}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBookmarked((b) => !b)}
                        aria-label="Bookmark question"
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                          bookmarked
                            ? "bg-[#D97706]/10 border-[#D97706]/30 text-[#D97706]"
                            : "bg-[#F2F3F5] border-[#E2E5E1] text-[#6E7570] hover:text-[#1B201C]"
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
                      </button>
                    </div>

                    {/* Question text */}
                    <h3 className="mt-4 text-[16px] font-semibold text-[#1B201C] leading-snug">
                      {DEMO_QUESTION.question}
                    </h3>

                    {/* Clickable options */}
                    <div className="mt-4 space-y-2.5">
                      {DEMO_QUESTION.options.map((opt, idx) => {
                        const isPicked = selected === idx;
                        const isCorrect = idx === DEMO_QUESTION.correctIndex;
                        const hasAnswered = selected !== null;

                        let style =
                          "bg-[#F8F9F8] border-[#E2E5E1] text-[#1B201C] hover:border-[#6B7D5C] hover:bg-white";
                        if (hasAnswered) {
                          if (isCorrect) {
                            style =
                              "bg-[#2E7D32]/10 border-[#2E7D32] text-[#1B201C]";
                          } else if (isPicked && !isCorrect) {
                            style =
                              "bg-[#C62828]/10 border-[#C62828] text-[#1B201C]";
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
                            className={`w-full flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left text-[14px] font-medium transition-all cursor-pointer ${style}`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-7 h-7 rounded-xl text-[12px] font-bold flex items-center justify-center shrink-0 ${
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
                              <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                            )}
                            {hasAnswered && isPicked && !isCorrect && (
                              <XCircle className="w-5 h-5 text-[#C62828] shrink-0" />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Instant Explanation Reveal */}
                    <AnimatePresence mode="wait">
                      {selected !== null ? (
                        <motion.div
                          key="explanation"
                          initial={{ opacity: 0, height: 0, y: 8 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 rounded-2xl bg-[#6B7D5C]/10 border border-[#6B7D5C]/25 p-3.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[12px] font-bold text-[#6B7D5C]">
                                {selected === DEMO_QUESTION.correctIndex
                                  ? "Correct · +1 Mastery Level"
                                  : "Added to Mistakes Queue (clears after 2 in a row)"}
                              </span>
                              <button
                                type="button"
                                onClick={() => setSelected(null)}
                                className="text-[11px] font-semibold text-[#6E7570] hover:text-[#1B201C] underline"
                              >
                                Reset
                              </button>
                            </div>
                            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#1B201C]">
                              {DEMO_QUESTION.explanation}
                            </p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.p
                          key="hint"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="mt-4 pb-2 text-center text-[12px] text-[#6E7570]"
                        >
                          Tap an option above to experience QOVIA&apos;s instant feedback
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </TiltCard>
              </motion.div>

              {/* Floating Accuracy Badge (Bottom-Right) */}
              <motion.div
                style={{ y: floatRightY }}
                initial={{ opacity: 0, x: 30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.78, duration: 0.8, ease: PREMIUM_EASE }}
                className="hidden sm:flex items-center gap-2.5 absolute -bottom-8 right-4 rounded-2xl bg-[#1B201C] text-white px-4 py-2.5 shadow-xl"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#7D8F6D]" />
                <span className="text-[12.5px] font-semibold tabular-nums">
                  92.4% Accuracy · Biology
                </span>
              </motion.div>
            </DirectionalReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
