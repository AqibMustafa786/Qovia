import React from "react";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExamMarquee } from "@/components/ExamMarquee";
import { BentoFeatures } from "@/components/BentoFeatures";
import { HowItWorks } from "@/components/HowItWorks";
import { AppShowcase } from "@/components/AppShowcase";
import { StatsBand } from "@/components/StatsBand";
import { Testimonials } from "@/components/Testimonials";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaFooter } from "@/components/CtaFooter";
import { PwaManager } from "@/components/PwaManager";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F2F3F5] text-[#1B201C] relative">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HeroSection />
        <ExamMarquee />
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
