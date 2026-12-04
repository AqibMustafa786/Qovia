"use client";

import React from "react";
import qoviaLive from "@/data/qovia-live.json";
import { ArrowRight, Check, Clock } from "lucide-react";
import {
  DirectionalReveal,
  MagneticButton,
  SplitHeadline,
} from "./MotionPrimitives";

const TIERS = [
  {
    name: "Early Access",
    tagline: "Everything live in QOVIA today—completely free while we grow.",
    priceLabel: "Free",
    priceSub: "No card required",
    featured: true,
    badge: "LIVE NOW",
    cta: "Start Practicing Free",
    href: "#download",
    dir: "left" as const,
    features: [
      `Full access to ${qoviaLive.stats.totalMcqs.toLocaleString()}+ verified unique MCQs`,
      "Adaptive 40/30/20/10 practice & mistake clearing",
      "Timed mock simulations & question palette",
      `${qoviaLive.stats.writingLessons} structured English writing lessons (${qoviaLive.stats.writingTopics} topics)`,
      "Bookmarks, daily streaks & study calendar",
      "Zero ads and zero third-party trackers",
    ],
  },
  {
    name: "QOVIA Pro",
    tagline: "Planned upgrade for upcoming AI tutor & national Exam Arena.",
    priceLabel: "Coming Soon",
    priceSub: "Pricing announced at launch",
    featured: false,
    badge: "ROADMAP",
    cta: "Notify Me at Launch",
    href: "/support",
    dir: "bottom" as const,
    features: [
      "RAG-grounded AI explanation assistant",
      "Expanded 5,000+ MCQ banks per exam track",
      "Scheduled QOVIA Exam Arena live mocks",
      "Province & national opt-in percentile ranks",
      "Offline downloadable revision packs",
    ],
  },
  {
    name: "Academies & Schools",
    tagline: "Partner with QOVIA for coaching centers & student cohorts.",
    priceLabel: "Partner",
    priceSub: "Custom pilot access",
    featured: false,
    badge: "PILOT",
    cta: "Contact Our Team",
    href: "/support",
    dir: "right" as const,
    features: [
      "Dedicated onboarding for student batches",
      "Custom syllabus-aligned mock test schedules",
      "Cohort performance & weak-topic summaries",
      "Direct content-review collaboration",
    ],
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-24 sm:py-36 bg-white border-y border-[#E2E5E1] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <DirectionalReveal direction="top" distance={20}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F3F5] border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
              Early Access &amp; Plans
            </span>
          </DirectionalReveal>
          <SplitHeadline
            as="h2"
            text="Start free today. Transparent plans as we expand."
            highlightWord="free"
            delay={0.08}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
          />
          <DirectionalReveal direction="bottom" delay={0.14} distance={20}>
            <p className="mt-4 text-[15.5px] text-[#6E7570] leading-relaxed">
              Every live QOVIA feature is currently free during Early Access. Paid Pro features will only launch once fully built and verified.
            </p>
          </DirectionalReveal>
        </div>

        {/* 3 Honest Access Cards */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {TIERS.map((plan, idx) => (
            <DirectionalReveal
              key={plan.name}
              direction={plan.dir}
              delay={0.08 * idx}
              distance={38}
            >
              <div
                className={`h-full rounded-[30px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                  plan.featured
                    ? "glass-sage text-white"
                    : "bg-[#F2F3F5] text-[#1B201C] border border-[#E2E5E1]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-[-0.02em]">
                      {plan.name}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${
                        plan.featured
                          ? "bg-white/18 text-white"
                          : "bg-white border border-[#E2E5E1] text-[#6B7D5C]"
                      }`}
                    >
                      {plan.featured ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {plan.badge}
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-[14px] ${
                      plan.featured ? "text-[#E7EEE2]" : "text-[#6E7570]"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-6">
                    <div className="text-3xl sm:text-4xl font-extrabold tracking-[-0.04em]">
                      {plan.priceLabel}
                    </div>
                    <p
                      className={`mt-1 text-[13px] font-medium ${
                        plan.featured ? "text-[#D5E0CE]" : "text-[#6E7570]"
                      }`}
                    >
                      {plan.priceSub}
                    </p>
                  </div>

                  <ul className="mt-7 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14.5px]"
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                            plan.featured
                              ? "bg-white/20 text-white"
                              : "bg-[#6B7D5C]/14 text-[#6B7D5C]"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span
                          className={
                            plan.featured ? "text-[#F2F7EE]" : "text-[#1B201C]"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-current/10">
                  <MagneticButton
                    href={plan.href}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-[14.5px] font-semibold transition-all ${
                      plan.featured
                        ? "bg-white text-[#1B201C] hover:bg-[#F2F3F5] shadow-md"
                        : "bg-[#1B201C] text-white hover:bg-[#2E3530]"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
