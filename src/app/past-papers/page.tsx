import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { LegalPageShell } from "@/components/LegalPageShell";
import { PastPapersClient } from "@/components/PastPapersClient";

export const metadata: Metadata = {
  title: "CSS English Past Papers (2001–2026) — QOVIA",
  description:
    "View and download 52 CSS English Essay and CSS English Précis & Composition past paper PDFs (2001–2026) for student preparation on QOVIA.",
};

export default function PastPapersPage() {
  return (
    <LegalPageShell
      activePath="/past-papers"
      badge="CSS Past Papers Archive"
      title="CSS English Past Papers (2001–2026)"
      subtitle="Browse, view, or download 52 compiled CSS English Essay (26 papers) and CSS English Précis & Composition (26 papers) PDFs—organized by year for focused preparation."
      effectiveDate="2001–2026 Archive · 52 PDFs"
    >
      {/* Educational Archive Disclaimer */}
      <div className="rounded-2xl bg-[#6B7D5C]/10 border border-[#6B7D5C]/25 p-4 sm:p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#6B7D5C] shrink-0 mt-0.5" />
        <p className="text-[13.5px] sm:text-[14px] text-[#1B201C] leading-relaxed">
          <strong>Educational Archive Disclaimer:</strong> These past papers are compiled strictly for student exam preparation. Current PDFs are third-party archive copies pending official FPSC cross-check. QOVIA is an independent educational platform and is <strong>not affiliated with or endorsed by FPSC</strong>.{" "}
          <Link
            href="/disclaimer"
            className="font-semibold text-[#6B7D5C] underline underline-offset-4"
          >
            Read full disclaimer
          </Link>
          .
        </p>
      </div>

      {/* Interactive Year-by-Year PDF List */}
      <PastPapersClient />
    </LegalPageShell>
  );
}
