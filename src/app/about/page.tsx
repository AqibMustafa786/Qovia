import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import qoviaLive from "@/data/qovia-live.json";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "About QOVIA — Calm AI Exam Preparation for Pakistan",
  description:
    "Learn about QOVIA's mission, supported Pakistani exams, and honest content verification standards.",
};

export default function AboutPage() {
  return (
    <LegalPageShell
      activePath="/about"
      badge="About QOVIA"
      title="Calm, Honest Exam Preparation for Pakistan"
      subtitle="QOVIA was built with one clear goal: give every Pakistani student a distraction-free, scientifically structured place to prepare for board, entry, and competitive examinations."
    >
      {/* Live App Snapshot Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { val: `${qoviaLive.stats.totalMcqs.toLocaleString()}+`, label: "Verified MCQs" },
          { val: `${qoviaLive.stats.examCategories}`, label: "Exam Categories" },
          { val: `${qoviaLive.stats.writingLessons}`, label: "Writing Lessons" },
          { val: `${qoviaLive.stats.educationBoards}`, label: "Education Boards" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-4 text-center"
          >
            <p className="text-2xl font-extrabold text-[#6B7D5C] tabular-nums">
              {stat.val}
            </p>
            <p className="mt-1 text-[12px] font-semibold text-[#6E7570]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          Our Mission
        </h2>
        <p className="mt-2.5">
          Students preparing for Matric, Intermediate, MDCAT, ECAT, NUST NET, CSS, PMS, FPSC, SPSC, STS, ECP, and Sindh teaching tests (PST, JEST, JST) often struggle with scattered PDFs, duplicate MCQs, wrong answer keys, and cluttered ad-heavy websites. QOVIA replaces that noise with a calm sage-and-alabaster workspace engineered for long focus sessions.
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#6B7D5C]" />
          Honest Content Labeling
        </h2>
        <p className="mt-2.5">
          Integrity is core to QOVIA. We never mislabel practice questions as official past papers. Every question in our bank follows transparent provenance:
        </p>
        <ul className="mt-3 space-y-2.5">
          {[
            {
              tag: "Past-Paper Verified",
              desc: "Checked directly against officially published past examination papers and keys.",
            },
            {
              tag: "Syllabus-Aligned Practice",
              desc: "Carefully authored and deduplicated strictly against current official curricula (e.g., PM&DC, BISE textbooks, FPSC/SPSC syllabi).",
            },
            {
              tag: "Continuous Quality Control",
              desc: "Exact and conceptual duplicates are stripped before publication, and every question includes a clear explanation.",
            },
          ].map((item) => (
            <li
              key={item.tag}
              className="flex items-start gap-2.5 rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-3.5"
            >
              <CheckCircle2 className="w-5 h-5 text-[#6B7D5C] shrink-0 mt-0.5" />
              <div className="text-[14px]">
                <strong className="text-[#1B201C]">{item.tag}:</strong>{" "}
                <span className="text-[#3A413C]">{item.desc}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl bg-[#6B7D5C]/10 border border-[#6B7D5C]/25 p-5 text-[14.5px] text-[#1B201C]">
        <strong>Independence Note:</strong> QOVIA is an independent educational platform and is not affiliated with any government agency or examination board.{" "}
        <Link href="/disclaimer" className="font-bold text-[#6B7D5C] underline underline-offset-4">
          Read full disclaimer →
        </Link>
      </section>
    </LegalPageShell>
  );
}
