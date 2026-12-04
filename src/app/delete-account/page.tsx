import type { Metadata } from "next";
import { Mail, Smartphone, Trash2 } from "lucide-react";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Delete Account & Data — QOVIA",
  description:
    "How to permanently delete your QOVIA account and associated study data in-app or by email request.",
};

export default function DeleteAccountPage() {
  return (
    <LegalPageShell
      activePath="/delete-account"
      badge="Account Privacy"
      title="Account & Data Deletion"
      subtitle="You are always in full control of your QOVIA data. Permanently delete your account instantly inside the app or by submitting a web email request below."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Method 1: Instant In-App */}
        <div className="rounded-2xl bg-[#6B7D5C] text-white p-5 sm:p-6">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-4">
            <Smartphone className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold">Option 1 — In-App (Instant)</h2>
          <ol className="mt-3 list-decimal pl-5 space-y-2 text-[14px] text-[#E7EEE2]">
            <li>Open the <strong className="text-white">QOVIA</strong> app and sign in.</li>
            <li>Open the <strong className="text-white">Profile</strong> tab.</li>
            <li>Tap <strong className="text-white">Delete Account</strong>.</li>
            <li>Re-authenticate to confirm permanent deletion.</li>
          </ol>
        </div>

        {/* Method 2: Email Web Request */}
        <div className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-5 sm:p-6">
          <div className="w-10 h-10 rounded-xl bg-[#6B7D5C]/12 text-[#6B7D5C] flex items-center justify-center mb-4">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-[#1B201C]">Option 2 — Email Request</h2>
          <p className="mt-3 text-[14px] text-[#3A413C] leading-relaxed">
            Can&apos;t access the app? Send an email from your registered QOVIA email address to{" "}
            <a
              href="mailto:support@qovia.pk?subject=QOVIA%20Account%20Deletion%20Request"
              className="font-bold text-[#6B7D5C] underline underline-offset-4"
            >
              support@qovia.pk
            </a>{" "}
            with the subject <strong className="text-[#1B201C]">&ldquo;QOVIA Account Deletion Request&rdquo;</strong>.
          </p>
          <p className="mt-3 text-[13px] font-semibold text-[#6E7570]">
            Processed within 7 business days.
          </p>
        </div>
      </div>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em] flex items-center gap-2">
          <Trash2 className="w-5 h-5 text-[#6B7D5C]" />
          What Data Is Permanently Deleted
        </h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>
            <strong className="text-[#1B201C]">Firebase Authentication Account:</strong> Your email, login provider link, and unique user ID (UID).
          </li>
          <li>
            <strong className="text-[#1B201C]">Cloud Firestore Profile (<code className="rounded bg-[#F2F3F5] px-1.5 py-0.5 text-[13px]">users/{"{uid}"}</code>):</strong> Name, selected exam track, goals, daily streaks, and overall stats.
          </li>
          <li>
            <strong className="text-[#1B201C]">All Subcollections:</strong> Question mastery stats (<code className="rounded bg-[#F2F3F5] px-1 py-0.5 text-[12.5px]">questionStats</code>), practice &amp; mock sessions, mistakes queue, bookmarked questions, study calendar plans, and essay drafts.
          </li>
          <li>
            <strong className="text-[#1B201C]">Optional Profile Photo:</strong> Your avatar reference (and hosted Cloudinary profile image upon deletion request).
          </li>
        </ul>
      </section>

      <div className="rounded-2xl bg-[#C62828]/8 border border-[#C62828]/20 p-4 text-[14px] text-[#1B201C]">
        <strong>Irreversible Action:</strong> Once your account is deleted, your study streak, mastery levels, and saved questions cannot be recovered. No personal study data is retained after deletion completes.
      </div>
    </LegalPageShell>
  );
}
