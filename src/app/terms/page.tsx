import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms of Service — QOVIA",
  description:
    "Terms of Service governing educational use of the QOVIA app and website.",
};

export default function TermsPage() {
  return (
    <LegalPageShell
      activePath="/terms"
      badge="QOVIA Terms"
      title="Terms of Service"
      subtitle="By creating an account or using the QOVIA mobile application or website, you agree to these clear, fair terms designed for educational self-assessment."
    >
      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          1. Educational Self-Assessment Use Only
        </h2>
        <p className="mt-2.5">
          QOVIA provides MCQ banks, timed mock tests, writing skill guides, and study analytics strictly for personal educational preparation and self-assessment. Official exam syllabi, paper patterns, dates, and negative marking rules may change by official notice—candidates should always confirm final requirements with the relevant conducting authority.
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          2. No Score, Admission, or Job Guarantee
        </h2>
        <p className="mt-2.5">
          While QOVIA is built to help you practice systematically and identify weak areas, we do not guarantee specific test scores, university admission, merit rankings, or government employment outcomes.
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          3. Independent Platform
        </h2>
        <p className="mt-2.5">
          QOVIA is completely independent and is not affiliated with any government testing agency or examination board. Please read our full{" "}
          <Link
            href="/disclaimer"
            className="font-semibold text-[#6B7D5C] underline underline-offset-4"
          >
            Government Non-Affiliation Disclaimer
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          4. User Conduct &amp; Acceptable Use
        </h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>Use your account lawfully and exclusively for personal study.</li>
          <li>Do not attempt automated scraping, bulk extraction, reverse engineering, or unauthorized access to QOVIA&apos;s APIs, question banks, or user records.</li>
          <li>Do not upload offensive, unlawful, or copyrighted material via profile avatars or study inputs.</li>
          <li>We may suspend accounts that abuse authentication, database, or media services.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          5. Account Termination &amp; Deletion
        </h2>
        <p className="mt-2.5">
          You may stop using QOVIA and permanently delete your account at any time via{" "}
          <Link
            href="/delete-account"
            className="font-semibold text-[#6B7D5C] underline underline-offset-4"
          >
            Delete Account
          </Link>
          .
        </p>
      </section>

      <section className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-5">
        <h2 className="text-[16px] font-bold text-[#1B201C]">6. Contact</h2>
        <p className="mt-1.5 text-[14.5px]">
          For questions, copyright notices, or content corrections, email{" "}
          <a
            href="mailto:support@qovia.pk"
            className="font-semibold text-[#6B7D5C] underline underline-offset-4"
          >
            support@qovia.pk
          </a>{" "}
          or visit our{" "}
          <Link href="/support" className="font-semibold text-[#6B7D5C] underline underline-offset-4">
            Help &amp; Support
          </Link>{" "}
          page.
        </p>
      </section>
    </LegalPageShell>
  );
}
