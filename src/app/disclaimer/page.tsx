import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Government Non-Affiliation Disclaimer — QOVIA",
  description:
    "Official disclaimer confirming QOVIA is an independent educational platform not affiliated with any government authority or exam board.",
};

const BODIES = [
  "Federal Public Service Commission (FPSC)",
  "Punjab Public Service Commission (PPSC)",
  "Sindh Public Service Commission (SPSC)",
  "Khyber Pakhtunkhwa & Balochistan PSC (KPPSC / BPSC)",
  "Sindh Testing Service (STS) & IBA Sukkur",
  "Federal Investigation Agency (FIA)",
  "Election Commission of Pakistan (ECP)",
  "Pakistan Medical & Dental Council (PM&DC) & NUMS",
  "UET (ECAT), NUST (NET), FAST-NUCES & GIKI",
  "NTS, PTS, OTS & Provincial BISE / FBISE Boards",
];

export default function DisclaimerPage() {
  return (
    <LegalPageShell
      activePath="/disclaimer"
      badge="Official Disclaimer"
      title="Government Non-Affiliation Disclaimer"
      subtitle="Transparency matters. QOVIA is an independent educational technology platform built to assist students with exam preparation."
    >
      <div className="rounded-2xl bg-[#6B7D5C]/12 border border-[#6B7D5C]/30 p-5 sm:p-6 flex items-start gap-3.5">
        <ShieldAlert className="w-6 h-6 text-[#6B7D5C] shrink-0 mt-0.5" />
        <p className="text-[15px] text-[#1B201C] leading-relaxed">
          <strong>Important Notice:</strong> QOVIA is an{" "}
          <strong>independent educational and self-assessment application</strong>. QOVIA is{" "}
          <strong>
            NOT affiliated with, endorsed by, sponsored by, authorized by, or officially connected to
          </strong>{" "}
          any government agency, public service commission, university, or examination board in Pakistan or elsewhere.
        </p>
      </div>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          Non-Affiliated Authorities &amp; Testing Bodies
        </h2>
        <p className="mt-2.5">
          All examination names, acronyms, and syllabus titles referenced inside QOVIA are used strictly for descriptive educational identification. QOVIA has no official connection to:
        </p>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BODIES.map((body) => (
            <div
              key={body}
              className="rounded-xl bg-[#F2F3F5] border border-[#E2E5E1] px-3.5 py-2.5 text-[13.5px] font-medium text-[#1B201C]"
            >
              {body}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          Content Provenance &amp; Official Verification
        </h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>
            Questions in QOVIA are clearly categorized by honest provenance (such as <em>syllabus-aligned practice</em>, <em>adapted past-paper concepts</em>, or <em>verified textbook references</em>) and are never misrepresented as leaked or official upcoming exam papers.
          </li>
          <li>
            For official advertisements, roll number slips, syllabus notifications, and merit lists, candidates must always consult the official website of the respective conducting authority.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-5">
        <p className="text-[14.5px]">
          Spotted a factual error or syllabus update? Report it directly inside the app or contact us on our{" "}
          <Link href="/support" className="font-semibold text-[#6B7D5C] underline underline-offset-4">
            Help &amp; Support
          </Link>{" "}
          page.
        </p>
      </section>
    </LegalPageShell>
  );
}
