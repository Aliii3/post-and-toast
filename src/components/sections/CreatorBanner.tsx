"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/data/content";
import { WavyRibbon } from "@/components/WavyRibbon";

export function CreatorBanner() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const copy = getCopy(locale);

  return (
    <section className="bg-[#FAF8F3] pt-16 sm:pt-20 overflow-hidden">
      {/* Slide 4: Giant Rounded Vivid #FF0E0E Manifesto Card for Creators */}
      <div className="site-container">
        <div className="relative overflow-hidden rounded-[32px] bg-[#FF0E0E] text-white shadow-[0_26px_64px_rgba(255,14,14,0.22)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center p-8 sm:p-12 lg:p-16 space-y-5">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-black px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                {isAr ? "مجتمع صناع المحتوى" : "FOR UGC CREATORS"}
              </span>

              <h2 className="display-heading text-4xl sm:text-5xl lg:text-[3.75rem] text-white leading-[1.04]">
                {copy.creatorBanner.title}
              </h2>

              <p className="text-xl sm:text-2xl font-bold text-black">
                {copy.creatorBanner.subtitle}
              </p>

              <p className="text-sm sm:text-base text-white/90 max-w-lg leading-relaxed">
                {copy.creatorBanner.description}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/creators-info"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-black px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#FAF8F3] hover:text-black"
                >
                  <span>{copy.creatorBanner.cta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/creator"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/50 px-6 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
                >
                  {copy.nav.creators}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[460px] bg-black">
              <img
                src="/images/ig/ig-08.jpg"
                alt="Post & Toast UGC Creator Spotlight"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Slide 4 Wavy Ribbon Flowing into FAQ */}
      <div className="mt-10">
        <WavyRibbon
          text="Join the Creators  ★  Turn Creativity Into Cash  ★  Post & Toast"
          bgColor="#0A0A0A"
          textColor="#FAF8F3"
          topBgColor="#FAF8F3"
          bottomBgColor="#FFFFFF"
        />
      </div>
    </section>
  );
}
