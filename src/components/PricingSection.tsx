"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  DirectionalReveal,
  MagneticButton,
  SplitHeadline,
} from "./MotionPrimitives";

const PLANS = [
  {
    name: "Starter",
    tagline: "Essential daily practice for any board or exam.",
    monthly: 0,
    annual: 0,
    featured: false,
    cta: "Start Free Forever",
    dir: "left" as const,
    features: [
      "Daily adaptive MCQ practice sessions",
      "Instant explanations & bookmarking",
      "Mistakes tracking & 2-in-a-row clearing",
      "Study streak & daily goal dashboard",
      "Android, iOS & Web cloud sync",
    ],
  },
  {
    name: "QOVIA Pro",
    tagline: "Full competitive edge for MDCAT, ECAT, CSS & SPSC.",
    monthly: 790,
    annual: 590,
    featured: true,
    badge: "MOST POPULAR",
    cta: "Upgrade to Pro",
    dir: "bottom" as const,
    features: [
      "Unlimited AI-adaptive 40/30/20/10 sessions",
      "Full timed mock exams & past papers archive",
      "CSS Essay outlines, precis & interview studio",
      "Deep subject & chapter mastery analytics",
      "Priority entry to QOVIA Exam Arena mocks",
      "Offline study packs & textbook citations",
    ],
  },
  {
    name: "Academy",
    tagline: "For coaching centers, schools & study cohorts.",
    monthly: 2490,
    annual: 1990,
    featured: false,
    cta: "Contact for Cohorts",
    dir: "right" as const,
    features: [
      "Up to 25 student seats included",
      "Custom scheduled mock test papers",
      "Cohort leaderboard & accuracy reports",
      "Teacher question-review dashboard",
      "Dedicated onboarding & WhatsApp support",
    ],
  },
];

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  return (
    <section
      id="pricing"
      className="py-24 sm:py-32 bg-white border-y border-[#E2E5E1] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <DirectionalReveal direction="top" distance={20}>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F3F5] border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
              Simple PKR Pricing
            </span>
          </DirectionalReveal>
          <SplitHeadline
            as="h2"
            text="Accessible exam prep built for every Pakistani student."
            highlightWord="every"
            delay={0.08}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
          />

          {/* Animated Billing Toggle */}
          <DirectionalReveal direction="bottom" delay={0.14} distance={20}>
            <div className="mt-8 inline-flex items-center rounded-full bg-[#F2F3F5] border border-[#E2E5E1] p-1.5">
              {(["monthly", "annual"] as const).map((mode) => {
                const active = billing === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setBilling(mode)}
                    className={`relative rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      active ? "text-white" : "text-[#6E7570] hover:text-[#1B201C]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pricing-billing-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#1B201C]"
                      />
                    )}
                    <span className="relative z-10 capitalize">
                      {mode === "annual" ? "Annual (Save 25%)" : "Monthly"}
                    </span>
                  </button>
                );
              })}
            </div>
          </DirectionalReveal>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan, idx) => {
            const price = billing === "annual" ? plan.annual : plan.monthly;
            return (
              <DirectionalReveal
                key={plan.name}
                direction={plan.dir}
                delay={0.08 * idx}
                distance={42}
              >
                <div
                  className={`h-full rounded-[30px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                    plan.featured
                      ? "bg-[#6B7D5C] text-white shadow-[0_26px_60px_-20px_rgba(107,125,92,0.55)] ring-1 ring-[#8A9B7B]"
                      : "bg-[#F2F3F5] text-[#1B201C] border border-[#E2E5E1]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold tracking-[-0.02em]">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-[11px] font-bold tracking-wide text-white">
                          <Sparkles className="w-3 h-3" />
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2 text-[14px] ${
                        plan.featured ? "text-[#E7EEE2]" : "text-[#6E7570]"
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="text-[15px] font-semibold opacity-80">Rs.</span>
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] tabular-nums">
                        {price.toLocaleString()}
                      </span>
                      <span
                        className={`text-[14px] ${
                          plan.featured ? "text-[#D5E0CE]" : "text-[#6E7570]"
                        }`}
                      >
                        / month
                      </span>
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
                      href="#download"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
