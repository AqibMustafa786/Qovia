"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Brain,
  CalendarDays,
  Clock,
  FilePenLine,
  RefreshCcw,
  Trophy,
} from "lucide-react";
import {
  DirectionalReveal,
  PREMIUM_EASE,
  SplitHeadline,
  TiltCard,
} from "./MotionPrimitives";

const ADAPTIVE_MIX = [
  { label: "Past Mistakes", pct: 40, color: "#6B7D5C" },
  { label: "Fresh Questions", pct: 30, color: "#1B201C" },
  { label: "Challenging", pct: 20, color: "#8FA37E" },
  { label: "Revision", pct: 10, color: "#C5CEC0" },
];

const STREAK_CELLS = [
  1, 2, 3, 2, 3, 1, 0,
  2, 3, 3, 3, 2, 3, 2,
  1, 2, 3, 3, 3, 3, 3,
];

function LiveMockClock() {
  const [secondsLeft, setSecondsLeft] = useState(5384); // 01:29:44

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 5400));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="rounded-full bg-[#F2F3F5] border border-[#E2E5E1] px-3.5 py-1.5 text-[13px] font-bold text-[#1B201C] tabular-nums">
      {hrs}:{mins}:{secs}
    </div>
  );
}

export function BentoFeatures() {
  return (
    <section id="features" className="py-24 sm:py-36 relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <DirectionalReveal direction="left" distance={26}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
              Built For Mastery
            </span>
          </DirectionalReveal>

          <SplitHeadline
            as="h2"
            text="Everything you need to outscore the curve."
            highlightWord="outscore"
            delay={0.08}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
          />

          <DirectionalReveal direction="bottom" delay={0.18} distance={24}>
            <p className="mt-4 text-lg text-[#6E7570] leading-relaxed">
              Every module in QOVIA is engineered around cognitive science—no clutter, no eye fatigue, just measurable daily progress.
            </p>
          </DirectionalReveal>
        </div>

        {/* Asymmetric 12-Col Bento Grid with Top/Left/Right/Bottom reveals */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {/* Card 1: Adaptive Spaced Repetition (7 cols, slides from LEFT) */}
          <DirectionalReveal
            direction="left"
            distance={48}
            className="md:col-span-7"
          >
            <TiltCard className="h-full">
              <div className="h-full rounded-[26px] sm:rounded-[28px] glass-card p-6 sm:p-8 hover:shadow-[0_24px_55px_-20px_rgba(107,125,92,0.22)] transition-shadow flex flex-col justify-between overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-7">
                    <div className="w-11 h-11 rounded-2xl bg-[#6B7D5C]/12 text-[#6B7D5C] flex items-center justify-center mb-5">
                      <Brain className="w-5 h-5" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#1B201C]">
                      Practice That Remembers
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#6E7570] leading-relaxed">
                      Every attempt updates your 0–5 mastery score. Your next session automatically balances mistakes, fresh questions, and spaced review.
                    </p>
                  </div>

                  <div className="sm:col-span-5">
                    <div className="relative rounded-2xl overflow-hidden border border-[#E2E5E1] bg-[#F2F3F5] aspect-square">
                      <Image
                        src="/images/feature-ai-brain.jpg"
                        alt="QOVIA Adaptive AI Learning Visualization"
                        fill
                        quality={80}
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>

                {/* Animated 40/30/20/10 Distribution Bar */}
                <div className="mt-7 pt-6 border-t border-[#E2E5E1]">
                  <div className="flex items-center justify-between text-[12px] font-semibold text-[#6E7570] mb-3">
                    <span>ADAPTIVE SESSION MIX</span>
                    <span className="text-[#6B7D5C] tabular-nums">40 / 30 / 20 / 10</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#F2F3F5] overflow-hidden flex gap-1 p-0.5">
                    {ADAPTIVE_MIX.map((seg, i) => (
                      <motion.div
                        key={seg.label}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${seg.pct}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.9,
                          delay: 0.25 + i * 0.1,
                          ease: PREMIUM_EASE,
                        }}
                        style={{ backgroundColor: seg.color }}
                        className="h-full rounded-full"
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                    {ADAPTIVE_MIX.map((seg) => (
                      <div key={seg.label} className="flex items-center gap-1.5 text-[12px] text-[#6E7570]">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: seg.color }}
                        />
                        <span>{seg.label}</span>
                        <span className="font-bold text-[#1B201C] tabular-nums">{seg.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </DirectionalReveal>

          {/* Card 2: Smart Mistake Clearing (5 cols, slides from RIGHT) */}
          <DirectionalReveal
            direction="right"
            distance={48}
            delay={0.08}
            className="md:col-span-5"
          >
            <div className="h-full rounded-[26px] sm:rounded-[28px] glass-sage text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white/15 text-white flex items-center justify-center mb-5">
                  <RefreshCcw className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.03em]">
                  Smart Mistakes Queue
                </h3>
                <p className="mt-2.5 text-[15px] text-[#E7EEE2] leading-relaxed">
                  Wrong answers are never lost. A mistake only clears when you answer it correctly{" "}
                  <strong className="text-white">twice in a row</strong>—guaranteeing true retention.
                </p>
              </div>

              <div className="mt-8 space-y-2.5">
                {[
                  { subject: "Organic Chemistry", pending: "6 to review", dots: 1 },
                  { subject: "Human Physiology", pending: "3 to review", dots: 2 },
                  { subject: "Current Affairs", pending: "Cleared!", dots: 2, done: true },
                ].map((item) => (
                  <div
                    key={item.subject}
                    className="rounded-2xl bg-[#637454] border border-[#8A9B7B]/50 px-4 py-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-[14px] font-semibold text-white">{item.subject}</p>
                      <p className="text-[12px] text-[#D5E0CE]">{item.pending}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {[0, 1].map((d) => (
                        <span
                          key={d}
                          className={`w-2.5 h-2.5 rounded-full ${
                            d < item.dots ? "bg-white" : "bg-white/25"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DirectionalReveal>

          {/* Card 3: Timed Mock Exams & Past Papers (5 cols, slides from TOP) */}
          <DirectionalReveal
            direction="top"
            distance={42}
            delay={0.05}
            className="md:col-span-5"
          >
            <div className="h-full rounded-[26px] sm:rounded-[28px] glass-card p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#1B201C] text-white flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <LiveMockClock />
                </div>

                <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#1B201C]">
                  Timed Mocks &amp; Exam Patterns
                </h3>
                <p className="mt-2.5 text-[15px] text-[#6E7570] leading-relaxed">
                  Real exam pressure with question palettes, mark-for-review flags, auto-submit timers, and syllabus-aligned subject weightages.
                </p>
              </div>

              <div className="relative mt-6 rounded-2xl overflow-hidden border border-[#E2E5E1] aspect-[4/3] bg-[#F2F3F5]">
                <Image
                  src="/images/feature-exam-arena.jpg"
                  alt="Timed Mock Exams and Analytics"
                  fill
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </DirectionalReveal>

          {/* Card 4: CSS Essay, Precis & Interview Studio (7 cols, slides from BOTTOM) */}
          <DirectionalReveal
            direction="bottom"
            distance={46}
            delay={0.12}
            className="md:col-span-7"
          >
            <div className="h-full rounded-[26px] sm:rounded-[28px] glass-card p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="max-w-md">
                  <div className="w-11 h-11 rounded-2xl bg-[#6B7D5C]/12 text-[#6B7D5C] flex items-center justify-center mb-5">
                    <FilePenLine className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#1B201C]">
                    CSS Writing, Precis &amp; Interview Studio
                  </h3>
                  <p className="mt-2.5 text-[15px] text-[#6E7570] leading-relaxed">
                    Go far beyond MCQs. Practice thesis statements, structured outlines, precis writing, idioms, pair of words, and mock panel interviews.
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center rounded-full bg-[#1B201C] text-white px-3.5 py-1.5 text-[11px] font-bold tracking-wide">
                  CSS · PMS READY
                </span>
              </div>

              {/* Interactive Rubric Preview */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    title: "Essay Practice",
                    metric: "Timed Writing Mode",
                    score: "2-Hr Timer",
                  },
                  {
                    title: "English Writing",
                    metric: "10 Structured Topics",
                    score: "51 Lessons",
                  },
                  {
                    title: "Honest Provenance",
                    metric: "Clear Source Labels",
                    score: "Audit-Verified",
                  },
                ].map((box) => (
                  <div
                    key={box.title}
                    className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-4 hover:border-[#6B7D5C] transition-colors"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E7570]">
                      {box.metric}
                    </p>
                    <p className="mt-1 text-[16px] font-bold text-[#1B201C]">
                      {box.title}
                    </p>
                    <p className="mt-2.5 inline-flex rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-[#6B7D5C] border border-[#E2E5E1] tabular-nums">
                      {box.score}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </DirectionalReveal>

          {/* Card 5: Study Calendar & Daily Streaks (6 cols, slides from LEFT) */}
          <DirectionalReveal
            direction="left"
            distance={44}
            delay={0.08}
            className="md:col-span-6"
          >
            <div className="h-full rounded-[26px] sm:rounded-[28px] glass-card p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="max-w-xs">
                <div className="w-10 h-10 rounded-xl bg-[#D97706]/12 text-[#D97706] flex items-center justify-center mb-4">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#1B201C]">
                  Study Calendar &amp; Streaks
                </h3>
                <p className="mt-2 text-[14px] text-[#6E7570] leading-relaxed">
                  Set your exam date, daily MCQ target, and build unstoppable consistency with visual study heatmaps.
                </p>
              </div>

              <div className="grid grid-cols-7 gap-1.5 p-3.5 rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] shrink-0">
                {STREAK_CELLS.map((lvl, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.02 * idx, duration: 0.3 }}
                    className={`w-5 h-5 rounded-md ${
                      lvl === 0
                        ? "bg-white border border-[#E2E5E1]"
                        : lvl === 1
                        ? "bg-[#6B7D5C]/30"
                        : lvl === 2
                        ? "bg-[#6B7D5C]/65"
                        : "bg-[#6B7D5C]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </DirectionalReveal>

          {/* Card 6: QOVIA Exam Arena (6 cols, slides from RIGHT) */}
          <DirectionalReveal
            direction="right"
            distance={44}
            delay={0.14}
            className="md:col-span-6"
          >
            <div className="h-full rounded-[28px] bg-[#1B201C] text-white p-6 sm:p-7 shadow-[0_20px_50px_-18px_rgba(27,32,28,0.45)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-[#6B7D5C]/25 blur-2xl pointer-events-none" />
              <div className="relative max-w-sm">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#D5E0CE] mb-4">
                  <Trophy className="w-3.5 h-3.5 text-[#A8BC97]" />
                  ROADMAP · COMING SOON
                </div>
                <h3 className="text-xl font-bold tracking-[-0.02em]">
                  QOVIA Exam Arena (Planned)
                </h3>
                <p className="mt-2 text-[14px] text-[#C2CBC0] leading-relaxed">
                  Our upcoming scheduled mock system where candidates will sit timed papers together and unlock opt-in city, province, and national rankings.
                </p>
              </div>

              <div className="relative rounded-2xl bg-white/8 border border-white/12 px-4 py-3.5 shrink-0">
                <p className="text-[11px] text-[#A8BC97] font-semibold">NEXT LIVE MOCK</p>
                <p className="text-[15px] font-bold text-white mt-0.5">MDCAT Full-Length</p>
                <div className="mt-2 flex items-center gap-2 text-[12px] text-[#D5E0CE]">
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  <span>200 MCQs · Server Timed</span>
                </div>
              </div>
            </div>
          </DirectionalReveal>
        </div>
      </div>
    </section>
  );
}
