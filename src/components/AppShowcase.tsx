"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BookMarked,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Home,
  Target,
} from "lucide-react";
import { DirectionalReveal, PREMIUM_EASE, SplitHeadline } from "./MotionPrimitives";

const TABS = [
  {
    id: "dashboard",
    label: "Home Dashboard",
    icon: Home,
    title: "A calm, adaptive command center.",
    desc: "Your dashboard adapts to your chosen track—whether MDCAT Pre-Medical or CSS—surfacing today's MCQ target, live streak, weak subjects, and upcoming mock tests.",
    highlights: [
      "Personalized daily question target & ring",
      "Real-time accuracy & study streak tracking",
      "One-tap resume for mixed or mistake sessions",
    ],
  },
  {
    id: "practice",
    label: "MCQ Engine",
    icon: BookMarked,
    title: "Instant clarity on every question.",
    desc: "Shuffled answer options, difficulty filters (Easy, Medium, Hard), instant green/red feedback, and textbook-cited explanations right when you need them.",
    highlights: [
      "Verified textbook chapter & page references",
      "Bookmark tough questions before answering",
      "Mistakes auto-clear after 2 consecutive wins",
    ],
  },
  {
    id: "mock",
    label: "Timed Mocks",
    icon: Clock,
    title: "Board-grade exam simulations.",
    desc: "Experience real countdown pressure with server-synced timers, interactive question palettes, mark-for-review flags, and instant post-exam breakdown.",
    highlights: [
      "Official subject weights & exam durations",
      "Mark for review & rapid question navigator",
      "Auto-submit & detailed answer key review",
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    title: "Know exactly where to focus next.",
    desc: "Subject-wise accuracy bars, weekly progress curves, and AI recommendations that pinpoint weak chapters before your exam arrives.",
    highlights: [
      "Subject & chapter mastery heatmaps",
      "Average time per question tracking",
      "Actionable AI revision recommendations",
    ],
  },
  {
    id: "css",
    label: "CSS Writing",
    icon: FileText,
    title: "Structured feedback for CSS & PMS.",
    desc: "Master English Essay outlines, thesis statements, precis writing, comprehension, and panel interview prep in one dedicated studio.",
    highlights: [
      "Essay outline & argument builder",
      "Precis, idioms & pair-of-words drills",
      "Save & bookmark high-yield revision notes",
    ],
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function AppShowcase() {
  const [active, setActive] = useState<TabId>("dashboard");
  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <section id="showcase" className="py-24 sm:py-36 bg-[#F2F3F5] bg-qovia-dots relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Centered Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <DirectionalReveal direction="top" distance={22}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
              Interactive App Preview
            </span>
          </DirectionalReveal>
          <SplitHeadline
            as="h2"
            text="Designed for long study sessions without eye strain."
            highlightWord="without"
            delay={0.08}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
          />
        </div>

        {/* Framer Motion Shared-Layout Pill Switcher — Single-Row Swipeable Liquid Glass Dock on Mobile */}
        <DirectionalReveal direction="bottom" delay={0.14} distance={24}>
          <div className="mt-8 sm:mt-10 flex justify-start sm:justify-center -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="inline-flex flex-nowrap items-center gap-1 sm:gap-1.5 rounded-full glass-pill p-1.5 overflow-x-auto no-scrollbar max-w-full">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === active;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActive(tab.id)}
                    className={`relative inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-4 py-2 sm:py-2.5 text-[12.5px] sm:text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-[#6E7570] hover:text-[#1B201C]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#6B7D5C] shadow-sm"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </DirectionalReveal>

        {/* Split Showcase: Left Description + Right Live Animated QOVIA App Device */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <DirectionalReveal direction="left" distance={44} className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                className="rounded-[26px] sm:rounded-[28px] glass-card p-6 sm:p-9"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F3F5] border border-[#E2E5E1] text-[#1B201C] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em]">
                  <current.icon className="w-3.5 h-3.5 text-[#6B7D5C]" />
                  {current.label}
                </span>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#1B201C]">
                  {current.title}
                </h3>
                <p className="mt-3 text-[15.5px] text-[#6E7570] leading-relaxed">
                  {current.desc}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14.5px] font-medium text-[#1B201C]">
                      <CheckCircle2 className="w-5 h-5 text-[#6B7D5C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </DirectionalReveal>

          {/* Right Realistic QOVIA App Frame (7 cols) */}
          <DirectionalReveal direction="right" distance={44} className="lg:col-span-7">
            <div className="rounded-[34px] bg-[#1B201C] p-3 sm:p-4 shadow-[0_32px_70px_-24px_rgba(27,32,28,0.45)] border border-[#2C332D]">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 text-[12px] text-[#A8B2A6]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                </div>
                <span className="font-semibold tracking-tight text-white/80">
                  QOVIA · {current.label}
                </span>
                <span className="tabular-nums text-[11px] bg-white/10 px-2 py-0.5 rounded-full">
                  Android · iOS · Web
                </span>
              </div>

              {/* Screen Surface */}
              <div className="mt-2 rounded-[24px] bg-[#F2F3F5] p-5 sm:p-6 min-h-[380px] flex flex-col justify-between overflow-hidden">
                <AnimatePresence mode="wait">
                  {active === "dashboard" && (
                    <motion.div
                      key="screen-dashboard"
                      initial={{ opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                      className="space-y-4"
                    >
                      <div className="rounded-2xl bg-[#6B7D5C] text-white p-5 flex items-center justify-between">
                        <div>
                          <p className="text-[12px] text-[#E7EEE2]">Good morning, Ayesha</p>
                          <h4 className="text-xl font-bold mt-0.5">MDCAT · Pre-Medical</h4>
                          <p className="text-[12.5px] text-[#D5E0CE] mt-1">
                            Target: 50 MCQs/day · 42 completed today
                          </p>
                        </div>
                        <div className="w-16 h-16 rounded-full border-4 border-white/25 border-t-white flex items-center justify-center font-extrabold text-[15px] tabular-nums">
                          84%
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {[
                          { label: "Streak", val: "14 Days", icon: Flame, tone: "text-[#D97706]" },
                          { label: "Accuracy", val: "88.4%", icon: Target, tone: "text-[#2E7D32]" },
                          { label: "Attempted", val: "1,420", icon: BookMarked, tone: "text-[#6B7D5C]" },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className="rounded-2xl bg-white border border-[#E2E5E1] p-2.5 sm:p-3.5"
                          >
                            <s.icon className={`w-4 h-4 ${s.tone}`} />
                            <p className="mt-1.5 sm:mt-2 text-[14px] sm:text-lg font-extrabold text-[#1B201C] tabular-nums">
                              {s.val}
                            </p>
                            <p className="text-[10.5px] sm:text-[11.5px] text-[#6E7570]">{s.label}</p>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl bg-white border border-[#E2E5E1] p-4 flex items-center justify-between">
                        <div>
                          <p className="text-[12px] font-bold text-[#6B7D5C]">RECOMMENDED NEXT</p>
                          <p className="text-[14.5px] font-semibold text-[#1B201C] mt-0.5">
                            Physics · Electrostatics (12 mistakes to clear)
                          </p>
                        </div>
                        <span className="rounded-full bg-[#6B7D5C] text-white text-[12px] font-semibold px-3.5 py-2">
                          Resume
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {active === "practice" && (
                    <motion.div
                      key="screen-practice"
                      initial={{ opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between text-[12px] font-semibold text-[#6E7570]">
                        <span>Chemistry · Organic Hydrocarbons · Hard</span>
                        <span className="tabular-nums text-[#6B7D5C]">Question 14 / 20</span>
                      </div>
                      <div className="h-2 rounded-full bg-white overflow-hidden">
                        <div className="h-full w-[70%] bg-[#6B7D5C] rounded-full" />
                      </div>
                      <div className="rounded-2xl bg-white border border-[#E2E5E1] p-5">
                        <p className="text-[15px] font-semibold text-[#1B201C]">
                          Which reagent distinguishes terminal alkynes from internal alkynes by forming a white precipitate?
                        </p>
                        <div className="mt-4 space-y-2">
                          {[
                            { k: "A", t: "Aqueous Bromine water", state: "idle" },
                            { k: "B", t: "Ammoniacal Silver Nitrate (Tollens')", state: "correct" },
                            { k: "C", t: "Cold dilute KMnO4", state: "idle" },
                          ].map((o) => (
                            <div
                              key={o.k}
                              className={`rounded-xl border px-3.5 py-2.5 text-[13.5px] font-medium flex items-center justify-between ${
                                o.state === "correct"
                                  ? "bg-[#2E7D32]/10 border-[#2E7D32] text-[#1B201C]"
                                  : "bg-[#F8F9F8] border-[#E2E5E1] text-[#6E7570]"
                              }`}
                            >
                              <span>
                                <strong className="mr-2">{o.k}.</strong>
                                {o.t}
                              </span>
                              {o.state === "correct" && (
                                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                              )}
                            </div>
                          ))}
                        </div>
                        <p className="mt-3.5 text-[12px] text-[#6B7D5C] font-medium">
                          Source: Sindh Textbook Board Chemistry Ch. 3, p. 84 · Verified
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {active === "mock" && (
                    <motion.div
                      key="screen-mock"
                      initial={{ opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                      className="space-y-4"
                    >
                      <div className="rounded-2xl bg-[#1B201C] text-white p-4 flex items-center justify-between">
                        <div>
                          <p className="text-[11px] text-[#A8BC97] font-semibold">FORMAL MOCK EXAM</p>
                          <p className="text-[15px] font-bold">ECAT Full-Length Paper #04</p>
                        </div>
                        <div className="rounded-xl bg-[#6B7D5C] px-3.5 py-2 font-bold text-[15px] tabular-nums">
                          01:14:22
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white border border-[#E2E5E1] p-5">
                        <p className="text-[12px] font-bold text-[#6E7570] uppercase tracking-wider mb-3">
                          Question Palette (100 MCQs)
                        </p>
                        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 sm:gap-2">
                          {Array.from({ length: 30 }).map((_, i) => {
                            const status =
                              i < 16
                                ? "bg-[#6B7D5C] text-white"
                                : i === 16
                                ? "bg-[#1B201C] text-white ring-2 ring-[#6B7D5C]"
                                : i === 19 || i === 22
                                ? "bg-[#D97706]/18 text-[#D97706] border border-[#D97706]/40"
                                : "bg-[#F2F3F5] text-[#6E7570]";
                            return (
                              <div
                                key={i}
                                className={`h-8 rounded-lg text-[11.5px] font-bold flex items-center justify-center tabular-nums ${status}`}
                              >
                                {i + 1}
                              </div>
                            );
                          })}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-4 text-[11.5px] text-[#6E7570]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-[#6B7D5C]" /> Answered (16)
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-[#D97706]/40" /> Marked for Review (2)
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded bg-[#F2F3F5] border border-[#E2E5E1]" /> Unvisited
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {active === "analytics" && (
                    <motion.div
                      key="screen-analytics"
                      initial={{ opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                      className="space-y-4"
                    >
                      <div className="rounded-2xl bg-white border border-[#E2E5E1] p-5 space-y-3.5">
                        <div className="flex items-center justify-between">
                          <h4 className="text-[15px] font-bold text-[#1B201C]">
                            Subject-Wise Accuracy
                          </h4>
                          <span className="text-[12px] font-bold text-[#6B7D5C] tabular-nums">
                            Overall 79.5%
                          </span>
                        </div>
                        {[
                          { name: "Biology", pct: 91, color: "#2E7D32" },
                          { name: "Chemistry", pct: 78, color: "#6B7D5C" },
                          { name: "English", pct: 84, color: "#7D8F6D" },
                          { name: "Physics", pct: 62, color: "#D97706" },
                        ].map((row) => (
                          <div key={row.name}>
                            <div className="flex justify-between text-[13px] font-medium mb-1">
                              <span className="text-[#1B201C]">{row.name}</span>
                              <span className="tabular-nums font-bold text-[#1B201C]">
                                {row.pct}%
                              </span>
                            </div>
                            <div className="h-2.5 rounded-full bg-[#F2F3F5] overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${row.pct}%` }}
                                transition={{ duration: 0.7, ease: PREMIUM_EASE }}
                                style={{ backgroundColor: row.color }}
                                className="h-full rounded-full"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-2xl bg-[#6B7D5C]/12 border border-[#6B7D5C]/25 p-4 text-[13px] text-[#1B201C]">
                        <strong className="text-[#6B7D5C]">AI Recommendation:</strong> Biology is exam-ready at 91%. Focus your next 2 sessions on Physics Mechanics &amp; Electricity.
                      </div>
                    </motion.div>
                  )}

                  {active === "css" && (
                    <motion.div
                      key="screen-css"
                      initial={{ opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: PREMIUM_EASE }}
                      className="space-y-4"
                    >
                      <div className="rounded-2xl bg-white border border-[#E2E5E1] p-5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7D5C]">
                            CSS English Essay · Outline Evaluation
                          </span>
                          <span className="rounded-full bg-[#2E7D32]/12 text-[#2E7D32] px-2.5 py-0.5 text-[11.5px] font-bold">
                            Strong Thesis
                          </span>
                        </div>
                        <h4 className="mt-2 text-[16px] font-bold text-[#1B201C]">
                          &ldquo;Climate Resilience &amp; Economic Security in South Asia&rdquo;
                        </h4>
                        <div className="mt-4 space-y-2 text-[13px] text-[#6E7570]">
                          <p className="rounded-xl bg-[#F2F3F5] px-3.5 py-2 text-[#1B201C]">
                            <strong>Thesis:</strong> Clear causal link established with actionable policy pillars.
                          </p>
                          <p className="rounded-xl bg-[#F2F3F5] px-3.5 py-2 text-[#1B201C]">
                            <strong>Coherence:</strong> Add 2 quantitative citations from Pakistan Economic Survey.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-[#6B7D5C] text-white p-4">
                          <p className="text-[11px] text-[#D5E0CE]">PRECIS DRILLS</p>
                          <p className="text-lg font-bold mt-0.5">18 / 25 Completed</p>
                        </div>
                        <div className="rounded-2xl bg-white border border-[#E2E5E1] p-4">
                          <p className="text-[11px] text-[#6E7570]">PAIR OF WORDS</p>
                          <p className="text-lg font-bold text-[#1B201C] mt-0.5">320 Mastered</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </DirectionalReveal>
        </div>
      </div>
    </section>
  );
}
