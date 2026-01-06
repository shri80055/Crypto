// src/pages/Homepage.tsx
import React from "react";
import HeroSection from "../components/HeroSection";
import TraditionalSection from "../components/TraditionalSection";
import InvestorsSection from "../components/InvestorsSection";
import InsightsSection from "../components/InsightsSection";
import FAQSection from "../components/FAQSection";

export default function Homepage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <HeroSection />
      <TraditionalSection />
      <InvestorsSection />
      <InsightsSection />
      <FAQSection />
    </main>
  );
}
