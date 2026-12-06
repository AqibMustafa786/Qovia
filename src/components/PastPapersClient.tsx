"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, Search } from "lucide-react";

const YEARS = Array.from({ length: 26 }, (_, i) => 2026 - i); // 2026 down to 2001

interface PaperEntry {
  year: number;
  type: "essay" | "precis";
  subject: string;
  filename: string;
  url: string;
}

const ALL_PAPERS: PaperEntry[] = [
  ...YEARS.map((year) => ({
    year,
    type: "essay" as const,
    subject: "CSS English Essay",
    filename: `essay_${year}.pdf`,
    url: `/past-papers/css/english_essay/essay_${year}.pdf`,
  })),
  ...YEARS.map((year) => ({
    year,
    type: "precis" as const,
    subject: "CSS English Précis & Composition",
    filename: `precis_${year}.pdf`,
    url: `/past-papers/css/english_precis/precis_${year}.pdf`,
  })),
];

export function PastPapersClient() {
  const [tab, setTab] = useState<"essay" | "precis" | "all">("essay");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PAPERS.filter((p) => {
      if (tab !== "all" && p.type !== tab) return false;
      if (!q) return true;
      return (
        String(p.year).includes(q) ||
        p.subject.toLowerCase().includes(q) ||
        p.filename.toLowerCase().includes(q)
      );
    });
  }, [tab, query]);

  return (
    <div className="space-y-6">
      {/* Filter Controls Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        {/* Outlined Pill Tabs */}
        <div className="inline-flex items-center rounded-full border border-[#1B201C]/20 bg-white/85 p-1.5 overflow-x-auto no-scrollbar max-w-full">
          {(
            [
              { id: "essay", label: "English Essay", count: 26 },
              { id: "precis", label: "Précis & Comp.", count: 26 },
              { id: "all", label: "All (52)", count: 52 },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-bold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? "text-white" : "text-[#1B201C]/75 hover:text-[#1B201C]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="css-papers-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#6B7D5C]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {item.id !== "all" && (
                  <span
                    className={`relative z-10 text-[10.5px] tabular-nums px-1.5 py-0.5 rounded-full ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#F2F3F5] text-[#6E7570]"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Year Search Input */}
        <div className="relative sm:w-56">
          <Search className="w-4 h-4 text-[#6E7570] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by year (e.g. 2026)"
            aria-label="Filter past papers by year"
            className="w-full rounded-full bg-white border border-[#E2E5E1] focus:border-[#6B7D5C] focus:outline-none pl-10 pr-4 py-2.5 text-[13.5px] text-[#1B201C] placeholder:text-[#6E7570]"
          />
        </div>
      </div>

      {/* Papers Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-8 text-center text-[14.5px] text-[#6E7570]">
          No past papers matched &ldquo;{query}&rdquo;. Try a year between 2001 and 2026.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filtered.map((paper) => (
            <div
              key={`${paper.type}-${paper.year}`}
              className="group rounded-2xl bg-[#F8F9F8] hover:bg-white border border-[#E2E5E1] hover:border-[#6B7D5C]/45 p-4 flex items-center justify-between gap-3 transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#6B7D5C]/12 text-[#6B7D5C] flex flex-col items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                  <span className="text-[9px] font-extrabold tracking-wider leading-none mt-0.5">
                    PDF
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[16px] font-extrabold text-[#1B201C] tabular-nums">
                      {paper.year}
                    </span>
                    <span className="rounded-full bg-white border border-[#E2E5E1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6B7D5C]">
                      {paper.type === "essay" ? "Essay" : "Précis"}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#6E7570] truncate mt-0.5">
                    {paper.subject}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#6B7D5C] hover:bg-[#5c6d4e] text-white text-[12px] font-bold px-3.5 py-2 transition-colors"
                >
                  View
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={paper.url}
                  download={paper.filename}
                  aria-label={`Download ${paper.subject} ${paper.year} PDF`}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-[#E2E5E1] hover:border-[#1B201C] text-[#1B201C] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
