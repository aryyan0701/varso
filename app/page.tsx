import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WelcomeSection } from "@/components/WelcomeSection";
import { HouseSection } from "@/components/HouseSection";
import { ThresholdDivider } from "@/components/ui/ThresholdDivider";
import { DiningSection } from "@/components/DiningSection";
import { SignatureDishes } from "@/components/SignatureDishes";
import { CelebrationsSection } from "@/components/CelebrationsSection";
import { Gallery } from "@/components/Gallery";
import { VisitSection } from "@/components/VisitSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-varso-ivory relative">
      <Header />
      <main id="main-content" className="flex-1 w-full relative">
        <Hero />
        <WelcomeSection />
        <HouseSection />
        <ThresholdDivider />
        <DiningSection />
        <SignatureDishes />
        <CelebrationsSection />
        <Gallery />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}
