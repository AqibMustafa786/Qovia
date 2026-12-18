"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { DirectionalReveal, SplitHeadline } from "./MotionPrimitives";

interface ExamItem {
  id: string;
  num: string;
  name: string;
  category: string;
  countDisplay: string;
  countLabel: string;
  status: "live" | "building";
  subjects: string[];
  featured?: "dark" | "sage";
}

const EXAMS: ExamItem[] = [
  {
    id: "one-paper",
    num: "01",
    name: "FPSC · PPSC · SPSC · STS · FIA",
    category: "Government One-Paper",
    countDisplay: "1,474",
    countLabel: "Verified MCQs",
    status: "live",
    subjects: ["GK", "Pak Studies", "Current Affairs", "Islamiat", "English", "Science"],
    featured: "dark",
  },
  {
    id: "engineering",
    num: "02",
    name: "ECAT · NUST NET · FAST · GIKI",
    category: "Engineering Entry Tests",
    countDisplay: "1,348",
    countLabel: "Verified MCQs",
    status: "live",
    subjects: ["Mathematics", "Physics", "Chemistry", "English", "CS"],
    featured: "sage",
  },
  {
    id: "medical",
    num: "03",
    name: "MDCAT (PM&DC) & NUMS 2026",
    category: "Medical Entry Tests",
    countDisplay: "749",
    countLabel: "Verified MCQs",
    status: "live",
    subjects: ["Biology", "Chemistry", "Physics", "English", "Logical Reasoning"],
  },
  {
    id: "jst",
    num: "04",
    name: "Sindh JST Science",
    category: "Teaching Recruitment",
    countDisplay: "436",
    countLabel: "Verified MCQs",
    status: "live",
    subjects: ["Biology", "Chemistry", "Physics", "Math", "Pedagogy"],
  },
  {
    id: "ecp",
    num: "05",
    name: "ECP (AEC BS-17)",
    category: "Election Commission",
    countDisplay: "430",
    countLabel: "Verified MCQs",
    status: "live",
    subjects: ["Constitution", "Elections Act 2017", "Reasoning", "GK", "English"],
  },
  {
    id: "jest-pst",
    num: "06",
    name: "Sindh JEST & PST",
    category: "Teaching Recruitment",
    countDisplay: "415",
    countLabel: "Verified MCQs",
    status: "live",
    subjects: ["Pedagogy", "General Science", "Math", "English", "Social Studies"],
  },
  {
    id: "past-papers-bank",
    num: "07",
    name: "Verified Past Papers Bank",
    category: "Multi-Exam Past Papers",
    countDisplay: "368",
    countLabel: "Past-Paper MCQs",
    status: "live",
    subjects: ["FPSC", "FIA", "SPSC", "STS", "PPSC", "ECAT", "NUST", "MDCAT"],
  },
  {
    id: "css-pms",
    num: "08",
    name: "CSS & PMS Civil Services",
    category: "Civil Services",
    countDisplay: "200",
    countLabel: "MCQs · 52 PDFs · 51 Lessons",
    status: "live",
    subjects: ["English Essay", "Précis & Comp.", "Compulsory MCQs", "2001–2026 PDFs"],
  },
  {
    id: "boards",
    num: "09",
    name: "Matric & Intermediate Boards",
    category: "6 Pakistani Boards",
    countDisplay: "6",
    countLabel: "Boards · Class 10 Pilot",
    status: "building",
    subjects: ["Sindh", "Punjab", "FBISE", "KPK", "Balochistan", "AJK"],
  },
];

const FILTERS = [
  { id: "all", label: "ALL TRACKS", count: 9 },
  { id: "live", label: "LIVE NOW", count: 8 },
  { id: "building", label: "EXPANDING", count: 1 },
] as const;

export function ExploreExams() {
  const [filter, setFilter] = useState<"all" | "live" | "building">("all");

  const filtered =
    filter === "all" ? EXAMS : EXAMS.filter((e) => e.status === filter);

  const showSpotlight = filter !== "building";
  const spotlightCards = showSpotlight
    ? filtered.filter((e) => e.featured)
    : [];
  const regularCards = showSpotlight
    ? filtered.filter((e) => !e.featured)
    : filtered;

  return (
    <section
      id="exams"
      className="py-24 sm:py-36 bg-[#F2F3F5] relative overflow-x-clip"
    >
      {/* Subtle Ambient Sage Air Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[820px] h-[380px] rounded-full bg-gradient-to-b from-[#6B7D5C]/10 via-transparent to-transparent blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Wacaco-Matched Filter Pill */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <div className="max-w-2xl">
            <DirectionalReveal direction="left" distance={24}>
              <div className="inline-flex items-center gap-3">
                <span className="text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#6B7D5C]">
                  EXAM DIRECTORY
                </span>
                <span className="h-3.5 w-[1.5px] bg-[#1B201C]/20" />
                <span className="text-[12px] font-medium text-[#6E7570]">
                  8 Live Tracks · 1 Expanding
                </span>
              </div>
            </DirectionalReveal>

            <SplitHeadline
              as="h2"
              text="Every major exam. One calm system."
              highlightWord="calm"
              delay={0.08}
              className="mt-3.5 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.045em] leading-[1.04] text-[#1B201C]"
            />
          </div>

          {/* Outlined Split-Pill Filter Bar */}
          <DirectionalReveal direction="right" distance={24}>
            <div className="inline-flex items-center rounded-full border border-[#1B201C]/20 bg-white/82 backdrop-blur-xl p-1.5 shadow-[0_10px_28px_-14px_rgba(27,32,28,0.14)] overflow-x-auto no-scrollbar max-w-full">
              {FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11.5px] font-bold tracking-[0.09em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active ? "text-white" : "text-[#1B201C]/75 hover:text-[#1B201C]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="exams-air-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[#6B7D5C] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 text-[10.5px] tabular-nums px-1.5 py-0.5 rounded-full ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#F2F3F5] text-[#6E7570]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </DirectionalReveal>
        </div>

        {/* ============================================================
            ASYMMETRIC SPOTLIGHT ROW (7-Col Charcoal + 5-Col Sage)
            3D Perspective Fly-In From Beyond Screen Edges
           ============================================================ */}
        <AnimatePresence mode="popLayout">
          {spotlightCards.length > 0 && (
            <motion.div
              key="spotlight-row"
              layout
              style={{ perspective: 1400 }}
              className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6"
            >
              {spotlightCards.map((exam, i) => {
                const isDark = exam.featured === "dark";
                return (
                  <motion.div
                    key={exam.id}
                    layout
                    initial={{
                      opacity: 0,
                      x: isDark ? -220 : 220,
                      y: 70,
                      rotateY: isDark ? 16 : -16,
                      rotateZ: isDark ? -2.5 : 2.5,
                      scale: 0.88,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotateY: 0,
                      rotateZ: 0,
                      scale: 1,
                    }}
                    exit={{ opacity: 0, scale: 0.94, y: -20 }}
                    viewport={{ once: true, amount: 0.08 }}
                    whileHover={{ y: -7 }}
                    transition={{
                      duration: 0.88,
                      delay: i * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                      willChange: "transform, opacity",
                    }}
                    className={isDark ? "lg:col-span-7" : "lg:col-span-5"}
                  >
                    <div
                      className={`group relative h-full rounded-[28px] sm:rounded-[34px] p-6 sm:p-8 lg:p-9 overflow-hidden flex flex-col justify-between transition-shadow duration-500 ${
                        isDark
                          ? "bg-[#1B201C] text-white shadow-[0_28px_65px_-22px_rgba(27,32,28,0.5)] hover:shadow-[0_36px_80px_-22px_rgba(27,32,28,0.62)]"
                          : "glass-sage text-white hover:shadow-[0_34px_75px_-20px_rgba(107,125,92,0.65)]"
                      }`}
                    >
                      {/* Subtle Texture & Giant Watermark Metric */}
                      <div className="absolute inset-0 bg-qovia-dots-dark opacity-50 pointer-events-none" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute -bottom-6 -right-3 text-[120px] sm:text-[155px] font-black tracking-[-0.07em] leading-none text-white/[0.06] tabular-nums"
                      >
                        {exam.countDisplay}
                      </span>

                      {/* Sculpted Top-Right Live Corner Notch */}
                      <div className="absolute top-0 right-0 rounded-bl-[22px] bg-[#F2F3F5] text-[#1B201C] px-4 py-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#2E7D32] animate-pulse" />
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.12em]">
                          Live Now
                        </span>
                      </div>

                      <div className="relative pr-24">
                        <div className="flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-white/70">
                          <span className="tabular-nums">{exam.num}</span>
                          <span>·</span>
                          <span>{exam.category}</span>
                        </div>

                        <h3 className="mt-3 text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] leading-[1.12] text-white">
                          {exam.name}
                        </h3>

                        <div className="mt-5 flex items-baseline gap-2.5">
                          <span className="text-4xl sm:text-5xl font-black tracking-[-0.04em] tabular-nums text-white">
                            {exam.countDisplay}
                          </span>
                          <span className="text-[13px] font-semibold text-white/75">
                            {exam.countLabel}
                          </span>
                        </div>
                      </div>

                      <div className="relative mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {exam.subjects.map((sub) => (
                            <span
                              key={sub}
                              className="rounded-full bg-white/12 border border-white/15 px-3 py-1 text-[11.5px] font-medium text-white/95"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>

                        <a
                          href="#download"
                          aria-label={`Start ${exam.name}`}
                          className="inline-flex items-center gap-2 rounded-full bg-white text-[#1B201C] hover:bg-[#F2F3F5] font-bold text-[12px] uppercase tracking-[0.08em] pl-4 pr-1.5 py-1.5 shrink-0 shadow-lg transition-all"
                        >
                          <span>Practice</span>
                          <span className="w-7 h-7 rounded-full bg-[#6B7D5C] text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================================
            FLOATING WEIGHTLESS BENTO GRID (3D Off-Screen Swoop-In)
           ============================================================ */}
        <motion.div
          layout
          style={{ perspective: 1400 }}
          className="mt-5 lg:mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {regularCards.map((exam, idx) => {
              const isLive = exam.status === "live";
              const col = idx % 3;
              const startX = col === 0 ? -190 : col === 2 ? 190 : 0;
              const startY = col === 1 ? 140 : 85;
              const startRotateY = col === 0 ? 15 : col === 2 ? -15 : 0;
              const startRotateX = col === 1 ? 16 : 8;

              return (
                <motion.div
                  key={exam.id}
                  layout
                  initial={{
                    opacity: 0,
                    x: startX,
                    y: startY,
                    rotateY: startRotateY,
                    rotateX: startRotateX,
                    scale: 0.86,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotateY: 0,
                    rotateX: 0,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, y: -24, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.06 }}
                  whileHover={{ y: -6 }}
                  transition={{
                    duration: 0.85,
                    delay: col * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    willChange: "transform, opacity",
                  }}
                >
                  <div
                    className={`group relative h-full rounded-[26px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                      isLive
                        ? "glass-card hover:shadow-[0_26px_55px_-20px_rgba(107,125,92,0.24)]"
                        : "bg-[#EAECE8]/75 border border-dashed border-[#C2CABC] hover:bg-white/80"
                    }`}
                  >
                    {/* Sculpted Top-Right Index & Status Notch */}
                    <div
                      className={`absolute top-0 right-0 rounded-bl-[20px] px-3.5 py-2 flex items-center gap-2 border-l border-b ${
                        isLive
                          ? "bg-[#F2F3F5] border-[#E2E5E1]"
                          : "bg-[#F2F3F5]/90 border-[#D2D8CE]"
                      }`}
                    >
                      {isLive ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-pulse" />
                          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[#2E7D32]">
                            Live
                          </span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3 text-[#6E7570]" />
                          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[#6E7570]">
                            Expanding
                          </span>
                        </>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6E7570] pr-20">
                        <span className="tabular-nums text-[#6B7D5C]">{exam.num}</span>
                        <span>·</span>
                        <span className="truncate">{exam.category}</span>
                      </div>

                      <h3 className="mt-3 text-[19px] font-bold tracking-[-0.025em] text-[#1B201C] leading-snug">
                        {exam.name}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span
                          className={`text-3xl font-black tracking-[-0.04em] tabular-nums ${
                            isLive ? "text-[#6B7D5C]" : "text-[#1B201C]/75"
                          }`}
                        >
                          {exam.countDisplay}
                        </span>
                        <span className="text-[12.5px] font-semibold text-[#6E7570]">
                          {exam.countLabel}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exam.subjects.map((sub) => (
                          <span
                            key={sub}
                            className="rounded-full bg-white/90 border border-[#E2E5E1] px-2.5 py-1 text-[11.5px] font-medium text-[#1B201C]"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E2E5E1]/80 flex items-center justify-between gap-3">
                      <span className="text-[12px] font-medium text-[#6E7570]">
                        {isLive
                          ? "Practice & Timed Mocks Ready"
                          : "Syllabus bank in progress"}
                      </span>

                      <a
                        href="#download"
                        aria-label={`Explore ${exam.name}`}
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isLive
                            ? "bg-[#6B7D5C] text-white group-hover:rotate-45 shadow-sm"
                            : "bg-white border border-[#E2E5E1] text-[#1B201C] group-hover:bg-[#1B201C] group-hover:text-white"
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
