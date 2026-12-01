"use client";

import CtaBand from "@/components/CtaBand";
import FeaturedClasses from "@/components/FeaturesClasses";
import FeaturesSection from "@/components/FeaturesSection";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <FeaturedClasses />
      <CtaBand />
    </>
  );
}
