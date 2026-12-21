"use client";

import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedClients } from "@/components/sections/TrustedClients";
import { SubHeroSection } from "@/components/sections/SubHeroSection";
import { ExploreCreations } from "@/components/sections/ExploreCreations";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { WhyUgcSection } from "@/components/sections/WhyUgcSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FeedbackSection } from "@/components/sections/FeedbackSection";
import { CreatorBanner } from "@/components/sections/CreatorBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { useLanguage } from "@/context/LanguageContext";
import { brandJourneySteps, homeFaqs, getCopy } from "@/data/content";

export default function HomePage() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  return (
    <>
      <HeroSection />
      <SubHeroSection />
      <TrustedClients />
      <ExploreCreations />
      <PackagesSection />
      <WhyUgcSection />
      <HowItWorks
        title={copy.howItWorks.title}
        description={copy.howItWorks.description}
        ctaText={copy.howItWorks.cta}
        ctaHref="#packages"
        imageSrc="/images/ig/ig-11.jpg"
        imageAlt="Post & Toast UGC Production Shoot"
        steps={brandJourneySteps}
        theme="light"
      />
      <FeedbackSection />
      <CreatorBanner />
      <FaqSection items={homeFaqs} />
      <ContactSection />
    </>
  );
}
