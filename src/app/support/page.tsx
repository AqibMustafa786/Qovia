import type { Metadata } from "next";
import Link from "next/link";
import { Flag, HelpCircle, Mail, MessageSquare } from "lucide-react";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Help & Support — QOVIA",
  description:
    "Get help with QOVIA, report an MCQ error, or contact our student support team.",
};

const QUICK_FAQS = [
  {
    q: "How do I report an incorrect MCQ or typo?",
    a: "Tap the Report icon directly inside any Practice or Review screen, or email support@qovia.pk with the Question ID (or screenshot) and the textbook reference. Verified corrections are patched in our next content update.",
  },
  {
    q: "My progress or streak isn't syncing across devices.",
    a: "Make sure you are signed in with the exact same Email or Google account on both devices and have an active internet connection so Cloud Firestore can sync your latest session.",
  },
  {
    q: "How do I change my selected exam or daily goal?",
    a: "Open Profile → Change Exam & Goals inside the QOVIA app. Switching tracks keeps your previous question history safely saved.",
  },
  {
    q: "How do I permanently delete my account?",
    a: "Go to Profile → Delete Account inside the app for instant deletion, or visit our Delete Account page for email deletion instructions.",
  },
];

export default function SupportPage() {
  return (
    <LegalPageShell
      activePath="/support"
      badge="Help Center"
      title="Help & Support"
      subtitle="Need assistance with your account, exam track, or spotted an MCQ that needs review? Our team is here to help."
    >
      {/* Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#6B7D5C] text-white p-5 sm:p-6">
          <Mail className="w-6 h-6 mb-3" />
          <h2 className="text-lg font-bold">Student Support Email</h2>
          <p className="mt-1.5 text-[14px] text-[#E7EEE2]">
            Account help, feedback, academy cohorts &amp; privacy requests.
          </p>
          <a
            href="mailto:support@qovia.pk"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white text-[#1B201C] font-bold text-[13.5px] px-4 py-2 hover:bg-[#F2F3F5] transition-colors"
          >
            support@qovia.pk
          </a>
        </div>

        <div className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-5 sm:p-6">
          <Flag className="w-6 h-6 text-[#6B7D5C] mb-3" />
          <h2 className="text-lg font-bold text-[#1B201C]">Report an MCQ Error</h2>
          <p className="mt-1.5 text-[14px] text-[#3A413C]">
            Include the exam name, question text or ID, and textbook/official source so our content team can verify and fix it fast.
          </p>
          <a
            href="mailto:support@qovia.pk?subject=QOVIA%20MCQ%20Correction%20Report"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1B201C] text-white font-semibold text-[13.5px] px-4 py-2 hover:bg-[#2E3530] transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Send Correction
          </a>
        </div>
      </div>

      {/* Quick FAQ */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em] flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#6B7D5C]" />
          Frequently Asked Questions
        </h2>
        <div className="mt-4 space-y-3">
          {QUICK_FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-4 sm:p-5"
            >
              <h3 className="text-[15px] font-bold text-[#1B201C]">{item.q}</h3>
              <p className="mt-1.5 text-[14px] text-[#3A413C] leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-2xl bg-[#6B7D5C]/10 border border-[#6B7D5C]/25 p-4 text-[14px] text-[#1B201C]">
        Looking to delete your account?{" "}
        <Link href="/delete-account" className="font-bold text-[#6B7D5C] underline underline-offset-4">
          Go to Account &amp; Data Deletion →
        </Link>
      </div>
    </LegalPageShell>
  );
}
