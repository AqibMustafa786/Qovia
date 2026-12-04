"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { DirectionalReveal, SplitHeadline } from "./MotionPrimitives";

interface ExamItem {
  id: string;
  name: string;
  category: string;
  mcqs: string;
  status: "live" | "building";
  subjects: string[];
}

const EXAMS: ExamItem[] = [
  {
    id: "one-paper",
    name: "FPSC · PPSC · SPSC · STS · FIA",
    category: "Government One-Paper",
    mcqs: "1,143 Verified MCQs",
    status: "live",
    subjects: ["GK", "Pak Studies", "Current Affairs", "Islamiat", "English", "Science"],
  },
  {
    id: "engineering",
    name: "ECAT · NUST NET · FAST · GIKI",
    category: "Engineering Entry Tests",
    mcqs: "808 Verified MCQs",
    status: "live",
    subjects: ["Mathematics", "Physics", "Chemistry", "English", "CS"],
  },
  {
    id: "jst",
    name: "Sindh JST Science",
    category: "Teaching Recruitment",
    mcqs: "436 Verified MCQs",
    status: "live",
    subjects: ["Biology", "Chemistry", "Physics", "Math", "Pedagogy"],
  },
  {
    id: "ecp",
    name: "ECP (AEC BS-17)",
    category: "Election Commission",
    mcqs: "430 Verified MCQs",
    status: "live",
    subjects: ["Constitution", "Elections Act 2017", "Reasoning", "GK", "English"],
  },
  {
    id: "mdcat",
    name: "MDCAT (PM&DC)",
    category: "Medical Entry Test",
    mcqs: "419 Verified MCQs",
    status: "live",
    subjects: ["Biology", "Chemistry", "Physics", "English", "Logical Reasoning"],
  },
  {
    id: "jest-pst",
    name: "Sindh JEST & PST",
    category: "Teaching Recruitment",
    mcqs: "415 Verified MCQs",
    status: "live",
    subjects: ["Pedagogy", "General Science", "Math", "English", "Social Studies"],
  },
  {
    id: "css-pms",
    name: "CSS & PMS Civil Services",
    category: "Civil Services",
    mcqs: "51 Writing Lessons Live",
    status: "building",
    subjects: ["English Essay", "Precis", "Grammar", "MCQs Expanding"],
  },
  {
    id: "boards",
    name: "Matric & Intermediate Boards",
    category: "6 Pakistani Boards",
    mcqs: "Class 10 Pilot · Expanding",
    status: "building",
    subjects: ["Sindh", "Punjab", "FBISE", "KPK", "Balochistan", "AJK"],
  },
  {
    id: "nums-nts",
    name: "NUMS · NTS · PTS · OTS",
    category: "University & Testing",
    mcqs: "Planned Track",
    status: "building",
    subjects: ["Analytical Reasoning", "Sciences", "Quantitative", "English"],
  },
];

export function ExploreExams() {
  const [filter, setFilter] = useState<"all" | "live" | "building">("all");

  const filtered =
    filter === "all" ? EXAMS : EXAMS.filter((e) => e.status === filter);

  return (
    <section id="exams" className="py-24 sm:py-36 bg-[#F2F3F5] relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <DirectionalReveal direction="left" distance={26}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
                Explore Exams
              </span>
            </DirectionalReveal>
            <SplitHeadline
              as="h2"
              text="Transparent exam coverage. Live today and expanding."
              highlightWord="Live"
              delay={0.08}
              className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
            />
          </div>

          {/* Filter Toggle */}
          <DirectionalReveal direction="right" distance={26}>
            <div className="inline-flex items-center rounded-full glass-pill p-1.5">
              {(
                [
                  { id: "all", label: "All Tracks" },
                  { id: "live", label: "Live Now" },
                  { id: "building", label: "Expanding" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                      active ? "text-white" : "text-[#6E7570] hover:text-[#1B201C]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="exams-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#6B7D5C]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </DirectionalReveal>
        </div>

        {/* Exam Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((exam, idx) => (
            <DirectionalReveal
              key={exam.id}
              direction="bottom"
              delay={0.04 * idx}
              distance={28}
            >
              <div
                className={`h-full rounded-[24px] p-6 flex flex-col justify-between hover:-translate-y-0.5 transition-transform ${
                  exam.status === "live"
                    ? "glass-card border-t-2 border-t-[#6B7D5C]"
                    : "bg-white/60 border border-dashed border-[#C5CEC0]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#6E7570]">
                      {exam.category}
                    </span>
                    {exam.status === "live" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32]/12 text-[#2E7D32] px-2.5 py-0.5 text-[11px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-pulse" />
                        Live Now
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F3F5] border border-[#E2E5E1] text-[#6E7570] px-2.5 py-0.5 text-[11px] font-bold">
                        <Clock className="w-3 h-3" />
                        Expanding
                      </span>
                    )}
                  </div>

                  <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#1B201C]">
                    {exam.name}
                  </h3>

                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#6B7D5C]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span className="tabular-nums">{exam.mcqs}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exam.subjects.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-full bg-[#F2F3F5] border border-[#E2E5E1] px-2.5 py-1 text-[11.5px] font-medium text-[#1B201C]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E5E1]/70 flex items-center justify-between">
                  <span className="text-[12px] text-[#6E7570]">
                    {exam.status === "live"
                      ? "Practice & Timed Mocks Ready"
                      : "Adding verified syllabus banks"}
                  </span>
                  <a
                    href="#download"
                    className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#6B7D5C] hover:text-[#1B201C] transition-colors"
                  >
                    Start
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </DirectionalReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
