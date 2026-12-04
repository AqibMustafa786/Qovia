"use client";

import React from "react";
import qoviaLive from "@/data/qovia-live.json";
import { DirectionalReveal } from "./MotionPrimitives";

const ROW_ONE = qoviaLive.marqueeRowOne;
const ROW_TWO = qoviaLive.marqueeRowTwo;

function Pill({ label, accent = false }: { label: string; accent?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[14px] font-semibold tracking-tight whitespace-nowrap border transition-colors ${
        accent
          ? "bg-[#6B7D5C]/10 border-[#6B7D5C]/25 text-[#1B201C]"
          : "bg-white border-[#E2E5E1] text-[#1B201C] shadow-[0_2px_10px_-4px_rgba(27,32,28,0.06)]"
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#6B7D5C]" />
      {label}
    </div>
  );
}

export function ExamMarquee() {
  return (
    <section className="py-12 sm:py-16 border-y border-[#E2E5E1] bg-white/70 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7">
        <DirectionalReveal direction="top" distance={20}>
          <p className="text-center text-[12px] font-bold uppercase tracking-[0.18em] text-[#6E7570]">
            One Unified Platform Across Every Major Pakistani Exam &amp; Board
          </p>
        </DirectionalReveal>
      </div>

      <div className="space-y-3.5 group marquee-mask">
        {/* Track 1: Right -> Left */}
        <div className="flex w-max animate-marquee-left gap-3">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <Pill key={`r1-${idx}`} label={item} accent={idx % 3 === 0} />
          ))}
        </div>

        {/* Track 2: Left -> Right */}
        <div className="flex w-max animate-marquee-right gap-3">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <Pill key={`r2-${idx}`} label={item} accent={idx % 4 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
