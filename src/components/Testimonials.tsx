"use client";

import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Eye,
  Layers,
  RefreshCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { DirectionalReveal, SplitHeadline } from "./MotionPrimitives";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Zero Duplicate MCQs",
    badge: "Quality Audited",
    body: "Every question bank is audited for exact and conceptual duplicates before publishing—so your study hours never go to waste on repeated stems.",
    dir: "left" as const,
  },
  {
    icon: CheckCircle2,
    title: "Honest Source Labeling",
    badge: "Full Transparency",
    body: "We clearly distinguish verified past-paper items from syllabus-aligned practice questions and dated current affairs—never mislabeling practice content.",
    dir: "bottom" as const,
  },
  {
    icon: RefreshCcw,
    title: "2-in-a-Row Mistake Clearing",
    badge: "True Retention",
    body: "Wrong answers move into your personal Mistakes Queue and only clear once you answer them correctly twice consecutively.",
    dir: "right" as const,
  },
  {
    icon: Eye,
    title: "Eye-Friendly Calm UI",
    badge: "Zero Ads",
    body: "No flashing pop-ups, no ad banners, and no harsh glare. Our warm sage-and-alabaster canvas is tuned for long late-night study sessions.",
    dir: "left" as const,
  },
  {
    icon: Layers,
    title: "Beyond Just MCQs",
    badge: "Complete Prep",
    body: "Combine MCQ practice with timed mock simulations, 51 structured English writing lessons, essay practice timers, and subject accuracy tracking.",
    dir: "top" as const,
  },
  {
    icon: Smartphone,
    title: "Private Cloud Sync",
    badge: "Firebase Secured",
    body: "Your streaks, bookmarks, mistake queues, and session history stay privately tied to your account—with instant in-app account deletion anytime.",
    dir: "right" as const,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32 bg-[#F2F3F5] relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <DirectionalReveal direction="top" distance={20}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
              Why QOVIA
            </span>
          </DirectionalReveal>
          <SplitHeadline
            as="h2"
            text="Built on accuracy, calm focus, and honest standards."
            highlightWord="honest"
            delay={0.08}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
          />
        </div>

        {/* Widescreen Education Mastery Visual Banner */}
        <DirectionalReveal direction="bottom" delay={0.12} distance={36} className="mt-12">
          <div className="rounded-[26px] sm:rounded-[34px] glass-card p-2 sm:p-2.5">
            <div className="relative rounded-[20px] sm:rounded-[26px] overflow-hidden aspect-[16/9] sm:aspect-[21/9] bg-[#E7EEE2]">
              <Image
                src="/images/edu-mastery-banner.jpg"
                alt="QOVIA structured mastery analytics and exam textbooks"
                fill
                quality={80}
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B201C]/20 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5">
                <span className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 text-[12px] font-semibold text-[#1B201C]">
                  <span className="w-2 h-2 rounded-full bg-[#6B7D5C]" />
                  Structured Mastery · Built for Exam Excellence
                </span>
              </div>
            </div>
          </div>
        </DirectionalReveal>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <DirectionalReveal
                key={item.title}
                direction={item.dir}
                delay={0.05 * idx}
                distance={36}
              >
                <div className="h-full rounded-[26px] glass-card p-6 sm:p-7 hover:-translate-y-1 hover:shadow-[0_22px_50px_-20px_rgba(107,125,92,0.2)] transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#6B7D5C]/12 text-[#6B7D5C] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="rounded-full bg-[#6B7D5C]/10 text-[#6B7D5C] px-2.5 py-1 text-[11px] font-bold">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#1B201C]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#6E7570] leading-relaxed">
                      {item.body}
                    </p>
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
