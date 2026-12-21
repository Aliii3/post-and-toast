"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { creatorFaqs, creatorJourneySteps, getCopy } from "@/data/content";
import { TrustedClients } from "@/components/sections/TrustedClients";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FeedbackSection } from "@/components/sections/FeedbackSection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function ForCreatorsPage() {
  const { locale, isRtl } = useLanguage();
  const copy = getCopy(locale);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <>
      {/* Framed Clean Creator Hero (Zero Muddy Red Wash) */}
      <section className="bg-[#FAF8F3] pt-6 sm:pt-8">
        <div className="site-container">
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#0A0A0A] text-white px-6 sm:px-10 lg:px-14 py-12 sm:py-16 border border-black/15">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7 space-y-5"
              >
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/70">
                  <span className="h-2 w-2 rounded-[2px] bg-[#FF0E0E]" />
                  <span>{locale === "ar" ? "مجتمع صناع المحتوى" : "CREATOR COMMUNITY"}</span>
                </div>
                <h1 className="display-heading text-4xl sm:text-5xl lg:text-[4.5rem] text-white">
                  {copy.creatorPage.heroTitle}
                </h1>
                <p className="text-xl sm:text-2xl font-bold text-[#FF0E0E]">
                  {copy.creatorPage.heroSubtitle}
                </p>
                <p className="text-base sm:text-lg font-normal text-white/75 max-w-xl leading-relaxed">
                  {copy.creatorPage.heroDesc}
                </p>
                <div className="pt-3">
                  <Link
                    href="/creators-info"
                    className="group inline-flex min-w-[224px] items-center justify-center gap-2.5 rounded-full bg-[#FF0E0E] px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_12px_28px_rgba(255,14,14,0.35)] transition hover:bg-white hover:text-black"
                  >
                    <span>{copy.creatorPage.heroCta}</span>
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </Link>
                </div>
              </motion.div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[24px] border border-white/15 bg-black shadow-2xl">
                  <img
                    src="/images/ig/ig-03.jpg"
                    alt="Become a Post & Toast UGC Creator"
                    className="w-full aspect-[4/5] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustedClients />

      {/* Why Become a UGC Creator? */}
      <section className="section-space bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-8">
              <h2 className="display-heading text-3xl sm:text-4xl lg:text-[3.3rem] text-black">
                {copy.creatorPage.whyTitle}
              </h2>

              <div className="space-y-6">
                {copy.creatorPage.whyItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 rounded-2xl border border-black/10 bg-[#FAFAFA] p-5"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF0E0E] text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-lg font-extrabold text-black">{item.title}</h3>
                      <p className="text-sm sm:text-base text-black/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[26px] border border-black/10 shadow-xl">
                <img
                  src="/images/ig/ig-09.jpg"
                  alt="UGC Creator Shoot"
                  className="w-full aspect-[4/3] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks
        title={copy.creatorPage.journeyTitle}
        description={copy.creatorPage.journeyDesc}
        ctaText={copy.creatorPage.journeyCta}
        ctaHref="/creators-info"
        imageSrc="/images/ig/ig-12.jpg"
        imageAlt="Creator workflow with Post & Toast"
        steps={creatorJourneySteps}
        theme="dark"
      />

      <FeedbackSection />
      <FaqSection items={creatorFaqs} />
    </>
  );
}
