import React from "react";
import dynamic from "next/dynamic";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExamMarquee } from "@/components/ExamMarquee";
import { ExploreExams } from "@/components/ExploreExams";
import { BentoFeatures } from "@/components/BentoFeatures";

// Code-split below-the-fold sections for instant first paint & zero lag
const HowItWorks = dynamic(() =>
  import("@/components/HowItWorks").then((m) => m.HowItWorks)
);
const AppShowcase = dynamic(() =>
  import("@/components/AppShowcase").then((m) => m.AppShowcase)
);
const StatsBand = dynamic(() =>
  import("@/components/StatsBand").then((m) => m.StatsBand)
);
const Testimonials = dynamic(() =>
  import("@/components/Testimonials").then((m) => m.Testimonials)
);
const PricingSection = dynamic(() =>
  import("@/components/PricingSection").then((m) => m.PricingSection)
);
const FaqSection = dynamic(() =>
  import("@/components/FaqSection").then((m) => m.FaqSection)
);
const CtaFooter = dynamic(() =>
  import("@/components/CtaFooter").then((m) => m.CtaFooter)
);
const PwaManager = dynamic(() =>
  import("@/components/PwaManager").then((m) => m.PwaManager)
);

export default function HomePage() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F2F3F5] text-[#1B201C] relative">
      <ScrollProgressBar />
      <Navbar />
      <main className="w-full max-w-full overflow-x-clip">
        <HeroSection />
        <ExamMarquee />
        <ExploreExams />
        <BentoFeatures />
        <HowItWorks />
        <AppShowcase />
        <StatsBand />
        <Testimonials />
        <PricingSection />
        <FaqSection />
      </main>
      <CtaFooter />
      <PwaManager />
    </div>
  );
}
