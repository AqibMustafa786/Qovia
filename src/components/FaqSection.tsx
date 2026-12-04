"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { DirectionalReveal, PREMIUM_EASE, SplitHeadline } from "./MotionPrimitives";

const FAQS = [
  {
    q: "Which Pakistani boards and exams does QOVIA cover?",
    a: "QOVIA supports Class 9–12 (Sindh, Punjab, Federal/FBISE, KPK, Balochistan & AJK Boards), Medical Entry Tests (MDCAT, NUMS), Engineering Entry Tests (ECAT, NUST NET, FAST, GIKI), Civil Services (CSS, PMS/PCS), Teaching Jobs (PST, JEST, JST Science), and Recruitment Commissions (FPSC, SPSC, PPSC, KPPSC, BPSC, STS, ECP, NTS, FIA, WAPDA).",
  },
  {
    q: "How does QOVIA's adaptive 40/30/20/10 repetition engine work?",
    a: "Every answer you submit is saved to your personal mastery profile (levels 0–5). Future sessions intelligently prioritize ~40% previously missed questions, 30% fresh unseen questions, 20% challenging questions, and 10% spaced revision—and mistakes only clear after you answer them right twice in a row.",
  },
  {
    q: "Are the MCQs and explanations verified against official textbooks?",
    a: "Yes. QOVIA's AI pipeline is strictly retrieval-grounded in official board textbooks, published syllabi, and past papers. Every question carries a traceable chapter/page reference and goes through validation and teacher review before being marked verified.",
  },
  {
    q: "Does QOVIA support CSS English Essay & Precis preparation?",
    a: "Absolutely. CSS and PMS candidates get a dedicated writing studio featuring essay outline builders, thesis statement drills, precis & comprehension exercises, pair of words, idioms, revision notes, and structured interview preparation.",
  },
  {
    q: "Can I sync my progress across Android, iOS, and Web?",
    a: "Yes. Sign in once with Google or Email and your streaks, bookmarks, mistake queues, mock test history, and study calendar stay seamlessly synced across your phone, tablet, and laptop.",
  },
  {
    q: "What is QOVIA Exam Arena?",
    a: "Exam Arena is our upcoming nationwide live mock testing event where thousands of students—such as MDCAT or Class 9 candidates—sit the exact same server-timed paper simultaneously and receive city, province, and national percentile rankings.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-32 bg-[#F2F3F5] relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <DirectionalReveal direction="left" distance={34}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E5E1] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B7D5C]">
                Common Questions
              </span>
              <SplitHeadline
                as="h2"
                text="Everything you want to know before starting."
                highlightWord="starting."
                delay={0.08}
                className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-[#1B201C]"
              />
              <p className="mt-4 text-[15.5px] text-[#6E7570] leading-relaxed">
                Have a question about your specific board, syllabus, or academy cohort? Reach our team anytime at{" "}
                <a
                  href="mailto:support@qovia.pk"
                  className="font-semibold text-[#6B7D5C] underline underline-offset-4"
                >
                  support@qovia.pk
                </a>
                .
              </p>
            </DirectionalReveal>
          </div>

          {/* Right Animated Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <DirectionalReveal
                  key={item.q}
                  direction="right"
                  delay={0.05 * idx}
                  distance={34}
                >
                  <div
                    className={`rounded-[24px] transition-all duration-300 ${
                      isOpen
                        ? "glass-card ring-1 ring-[#6B7D5C]/35 shadow-[0_14px_35px_-16px_rgba(107,125,92,0.2)]"
                        : "glass-card opacity-90 hover:opacity-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <span className="text-[16px] font-bold text-[#1B201C] leading-snug">
                        {item.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.28, ease: PREMIUM_EASE }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#6B7D5C] text-white"
                            : "bg-[#F2F3F5] text-[#1B201C]"
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-[15px] text-[#6E7570] leading-relaxed">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </DirectionalReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
