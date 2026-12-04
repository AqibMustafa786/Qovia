"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { DirectionalReveal, SplitHeadline } from "./MotionPrimitives";

const STORIES = [
  {
    name: "Ayesha Siddiqui",
    role: "MDCAT Candidate · Karachi",
    quote:
      "The 2-in-a-row mistake clearing completely changed how I revise Biology and Organic Chemistry. No eye strain even after 3-hour night sessions.",
    badge: "94% Bio Accuracy",
    dir: "left" as const,
  },
  {
    name: "Hamza Tariq",
    role: "NUST NET & ECAT · Lahore",
    quote:
      "Timed mocks with the question palette feel just like the real computer-based test. Seeing my Physics weak chapters immediately saved weeks.",
    badge: "NET Score 162/200",
    dir: "bottom" as const,
  },
  {
    name: "Sanaullah Baloch",
    role: "CSS & PMS Aspirant · Islamabad",
    quote:
      "Finally an app that treats CSS seriously—not just random GK MCQs, but actual Essay outline practice, precis drills, and structured revision notes.",
    badge: "CSS 2026 Track",
    dir: "right" as const,
  },
  {
    name: "Zainab Memon",
    role: "SPSC & JST Science · Hyderabad",
    quote:
      "Having Sindh Textbook Board references right inside the MCQ explanation gave me total confidence. Every answer is verifiable.",
    badge: "Sindh Board Verified",
    dir: "left" as const,
  },
  {
    name: "Bilal Ahmed",
    role: "FSc Pre-Engineering · Rawalpindi",
    quote:
      "The calm sage design keeps me focused without distractions. My 21-day study streak kept me consistent right up to my FBISE board exams.",
    badge: "21-Day Streak",
    dir: "top" as const,
  },
  {
    name: "Fatima Noor",
    role: "FPSC One-Paper · Peshawar",
    quote:
      "Bookmarking tricky Current Affairs and Islamiat questions and practicing only my saved deck before the exam was a game changer.",
    badge: "Top 5% Mock Rank",
    dir: "right" as const,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32 bg-[#F2F3F5] relative overflow-hidden cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <DirectionalReveal direction="top" distance={20}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
              Student Stories
            </span>
          </DirectionalReveal>
          <SplitHeadline
            as="h2"
            text="Loved by focused learners across every province."
            highlightWord="focused"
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
          {STORIES.map((story, idx) => (
            <DirectionalReveal
              key={story.name}
              direction={story.dir}
              delay={0.05 * idx}
              distance={40}
            >
              <div className="h-full rounded-[26px] glass-card p-6 sm:p-7 hover:-translate-y-1 hover:shadow-[0_22px_50px_-20px_rgba(107,125,92,0.2)] transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-0.5 text-[#6B7D5C]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-[#6B7D5C]/10 text-[#6B7D5C] px-2.5 py-1 text-[11px] font-bold">
                      {story.badge}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#1B201C] leading-relaxed">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E2E5E1] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#6B7D5C] text-white font-bold text-[14px] flex items-center justify-center shrink-0">
                    {story.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-[14.5px] font-bold text-[#1B201C] leading-tight">
                      {story.name}
                    </p>
                    <p className="text-[12.5px] text-[#6E7570] mt-0.5">{story.role}</p>
                  </div>
                </div>
              </div>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
