"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Layers, LineChart } from "lucide-react";
import { DirectionalReveal, SplitHeadline } from "./MotionPrimitives";

const STEPS = [
  {
    number: "01",
    title: "Select Your Board, Track & Exam",
    description:
      "Tell QOVIA whether you're preparing for Matric, Intermediate (Sindh, Punjab, FBISE, KPK), MDCAT, ECAT, CSS, or SPSC/FPSC. Pick your subjects, daily goal, and target exam date in under 60 seconds.",
    badge: "5-Step Guided Onboarding",
    icon: Compass,
    chips: ["MDCAT · Pre-Medical", "Sindh & Punjab Boards", "Daily Target: 50 MCQs"],
    side: "left" as const,
  },
  {
    number: "02",
    title: "Practice with Adaptive AI Feedback",
    description:
      "Every session shuffles options, delivers instant green/red verification with textbook page citations, and saves your mastery level. Weak topics automatically resurface until you ace them twice in a row.",
    badge: "Spaced Repetition Engine",
    icon: Layers,
    chips: ["Instant Explanations", "Bookmark & Review", "Auto-Mistake Clearing"],
    side: "right" as const,
  },
  {
    number: "03",
    title: "Conquer Timed Mocks & Track Mastery",
    description:
      "Step into realistic timed mock exams with question palettes and auto-submission. Review subject-wise accuracy breakdowns and follow AI recommendations to close every weak chapter before test day.",
    badge: "Exam-Day Simulation",
    icon: LineChart,
    chips: ["Countdown Timer", "Subject Accuracy Radar", "Weak-Topic Alerts"],
    side: "left" as const,
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 bg-white border-y border-[#E2E5E1] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <DirectionalReveal direction="top" distance={20}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F3F5] border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
              How QOVIA Works
            </span>
          </DirectionalReveal>
          <SplitHeadline
            as="h2"
            text="From day one to exam day in three calm steps."
            highlightWord="three"
            delay={0.08}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
          />
        </div>

        {/* Scroll-Driven Vertical Timeline */}
        <div ref={containerRef} className="relative mt-16 sm:mt-20">
          {/* Center Track Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#E2E5E1] rounded-full">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-[#6B7D5C] rounded-full origin-top"
            />
          </div>

          <div className="space-y-10 md:space-y-16">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isLeft = step.side === "left";

              return (
                <div
                  key={step.number}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center"
                >
                  {/* Center Node Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border-2 border-[#6B7D5C] shadow-md items-center justify-center z-10">
                    <span className="text-[13px] font-extrabold text-[#6B7D5C] tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Content Card */}
                  <DirectionalReveal
                    direction={isLeft ? "left" : "right"}
                    distance={52}
                    delay={0.06 * index}
                    className={isLeft ? "md:col-start-1" : "md:col-start-2"}
                  >
                    <div className="rounded-[28px] bg-[#F2F3F5] border border-[#E2E5E1] p-6 sm:p-8 hover:bg-white hover:shadow-[0_20px_50px_-20px_rgba(27,32,28,0.12)] transition-all duration-300">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E5E1] px-3 py-1 text-[12px] font-semibold text-[#6B7D5C]">
                          <Icon className="w-3.5 h-3.5" />
                          {step.badge}
                        </div>
                        <span className="md:hidden text-[13px] font-extrabold text-[#6B7D5C] tabular-nums">
                          STEP {step.number}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#1B201C]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-[#6E7570] leading-relaxed">
                        {step.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {step.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full bg-white border border-[#E2E5E1] px-3 py-1 text-[12px] font-medium text-[#1B201C]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </DirectionalReveal>

                  {/* Opposite column spacer on desktop */}
                  <div className={`hidden md:block ${isLeft ? "md:col-start-2" : "md:col-start-1 md:row-start-1"}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
