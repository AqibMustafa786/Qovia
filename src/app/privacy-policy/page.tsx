import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy — QOVIA",
  description:
    "How QOVIA collects, uses, protects, and deletes your account and exam preparation data.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      activePath="/privacy-policy"
      badge="QOVIA Legal"
      title="Privacy Policy"
      subtitle="QOVIA is an independent educational and competitive-examination preparation platform. This policy explains what data we collect, why we collect it, how we protect it, and how you can delete your account at any time."
    >
      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          1. Information We Collect
        </h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>
            <strong className="text-[#1B201C]">Account Information:</strong> Your display name, email address, and authentication UID when you sign up using Email/Password or Google Sign-In via Firebase Authentication.
          </li>
          <li>
            <strong className="text-[#1B201C]">Study Preferences &amp; Progress:</strong> Stored in Cloud Firestore under <code className="rounded bg-[#F2F3F5] px-1.5 py-0.5 text-[13px]">users/{"{uid}"}</code>, including your selected exam track, subjects, daily study targets, MCQ attempt history, mastery scores, mistake records, bookmarks, study calendar, and essay drafts.
          </li>
          <li>
            <strong className="text-[#1B201C]">Profile Photo (Optional):</strong> Only if you choose to upload a profile avatar from your device gallery.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          2. How We Use Your Data
        </h2>
        <p className="mt-2.5">
          We use your data strictly to deliver core QOVIA learning features: authenticating your account, syncing your exam preparation across devices, powering adaptive spaced repetition and mistake reviews, and displaying your optional profile photo.
        </p>
        <div className="mt-4 rounded-2xl bg-[#6B7D5C]/10 border border-[#6B7D5C]/25 p-4 text-[14.5px] text-[#1B201C]">
          <strong>Zero Ads &amp; Zero Data Selling:</strong> QOVIA does <strong>not</strong> sell your personal data, does <strong>not</strong> run third-party advertising SDKs, and does <strong>not</strong> use cross-app tracking.
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          3. Third-Party Service Providers
        </h2>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>
            <strong className="text-[#1B201C]">Google Firebase (Authentication &amp; Cloud Firestore):</strong> Provides encrypted authentication and private cloud storage of your study profile and progress.
          </li>
          <li>
            <strong className="text-[#1B201C]">Cloudinary:</strong> Provides secure HTTPS hosting and optimization solely for optional user profile avatars.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          4. Data Security &amp; Retention
        </h2>
        <p className="mt-2.5">
          All network communication is encrypted via HTTPS/TLS. Firestore security rules restrict access to <code className="rounded bg-[#F2F3F5] px-1.5 py-0.5 text-[13px]">users/{"{uid}"}</code> strictly to the authenticated account owner. We retain your study data only while your account remains active.
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          5. Account &amp; Data Deletion
        </h2>
        <p className="mt-2.5">
          You can permanently delete your account and all associated study data at any time directly inside the QOVIA app (<strong className="text-[#1B201C]">Profile → Delete Account</strong>) or via our dedicated{" "}
          <Link
            href="/delete-account"
            className="font-semibold text-[#6B7D5C] underline underline-offset-4"
          >
            Account &amp; Data Deletion
          </Link>{" "}
          page.
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold text-[#1B201C] tracking-[-0.02em]">
          6. Student &amp; Minor Privacy
        </h2>
        <p className="mt-2.5">
          QOVIA is designed for secondary-school, university, and competitive-examination candidates. If you are under the applicable age of digital consent in your jurisdiction, please use QOVIA with parent or guardian permission.
        </p>
      </section>

      <section className="rounded-2xl bg-[#F2F3F5] border border-[#E2E5E1] p-5">
        <h2 className="text-[16px] font-bold text-[#1B201C]">7. Contact &amp; Privacy Inquiries</h2>
        <p className="mt-1.5 text-[14.5px]">
          Support Email:{" "}
          <a
            href="mailto:support@qovia.pk"
            className="font-semibold text-[#6B7D5C] underline underline-offset-4"
          >
            support@qovia.pk
          </a>
          <br />
          Official Website:{" "}
          <a
            href="https://qovia.vercel.app"
            className="font-semibold text-[#6B7D5C] underline underline-offset-4"
          >
            https://qovia.vercel.app
          </a>
        </p>
      </section>
    </LegalPageShell>
  );
}
