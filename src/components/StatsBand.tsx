"use client";

import React from "react";
import qoviaLive from "@/data/qovia-live.json";
import {
  AnimatedCounter,
  DirectionalReveal,
  SplitHeadline,
} from "./MotionPrimitives";

const METRICS = [
  {
    value: qoviaLive.stats.totalMcqs,
    suffix: "+",
    label: "Verified Unique MCQs",
    sub: "Duplicate-free bank across MDCAT, Engineering, One-Paper, ECP & Teaching",
    dir: "left" as const,
  },
  {
    value: qoviaLive.stats.examCategories,
    suffix: "",
    label: "Exam Categories",
    sub: `Across ${qoviaLive.stats.examTracks} tracks: Medical, Engineering, CSS/PMS, FPSC, SPSC & Boards`,
    dir: "top" as const,
  },
  {
    value: qoviaLive.stats.writingLessons,
    suffix: "",
    label: "Writing Skills Lessons",
    sub: `${qoviaLive.stats.writingTopics} structured English Essay, Precis & Grammar topics built in`,
    dir: "bottom" as const,
  },
  {
    value: qoviaLive.stats.educationBoards,
    suffix: "",
    label: "Education Boards",
    sub: "Sindh, Punjab, FBISE, KPK, Balochistan & AJK",
    dir: "right" as const,
  },
];

export function StatsBand() {
  return (
    <section className="py-20 sm:py-28 bg-[#1B201C] text-white relative overflow-x-clip bg-qovia-dots-dark">
      {/* Ambient sage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full bg-[#6B7D5C]/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <DirectionalReveal direction="left" distance={26}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-white/15 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#A8BC97]">
                Scale &amp; Precision
              </span>
            </DirectionalReveal>
            <SplitHeadline
              as="h2"
              text="Engineered for serious results across Pakistan."
              highlightWord="serious"
              delay={0.08}
              className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-white"
            />
          </div>

          <DirectionalReveal direction="right" distance={26} delay={0.14}>
            <p className="text-[15.5px] text-[#C2CBC0] max-w-md leading-relaxed">
              From Class 9 board textbooks to Federal Public Service Commission past papers—QOVIA brings verified depth into a fast, serene interface.
            </p>
          </DirectionalReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {METRICS.map((m, i) => (
            <DirectionalReveal
              key={m.label}
              direction={m.dir}
              delay={0.08 * i}
              distance={40}
            >
              <div className="h-full rounded-[26px] bg-white/[0.04] backdrop-blur-sm border border-white/10 p-6 sm:p-7 hover:border-[#6B7D5C]/70 hover:bg-white/[0.06] transition-all">
                <div className="text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-white">
                  <AnimatedCounter value={m.value} suffix={m.suffix} />
                </div>
                <p className="mt-3 text-[16px] font-bold text-[#E7EEE2]">
                  {m.label}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#A3AEA1] leading-relaxed">
                  {m.sub}
                </p>
              </div>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
