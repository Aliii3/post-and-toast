"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { creationsData, type CreationItem } from "@/data/content";
import { ReelModal } from "@/components/ReelModal";

export function ExploreCreations() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const [activeReel, setActiveReel] = useState<CreationItem | null>(null);

  const featuredPolaroids = [
    { reel: creationsData[2], tilt: "-rotate-6 md:-rotate-[7deg] md:translate-y-8" },
    { reel: creationsData[0], tilt: "rotate-0 z-20 md:-translate-y-4" },
    { reel: creationsData[1], tilt: "rotate-6 md:rotate-[7deg] md:translate-y-8" },
  ];

  return (
    <section className="relative bg-[#0A0A0A] text-[#FAF8F3] py-20 sm:py-24 lg:py-28 overflow-hidden border-y border-white/10">
      <div className="site-container">
        {/* Slide 2: Giant Edge-to-Edge "OUR WORK" Typography */}
        <h2
          className="giant-backdrop-word text-center text-[#FAF8F3] text-[clamp(3.4rem,13.5vw,12rem)] leading-[0.82] tracking-[0.03em]"
          aria-label={isAr ? "أعمالنا" : "OUR WORK"}
        >
          {isAr ? "أعمالنا" : "OUR WORK"}
        </h2>

        {/* Slide 2: 3 Overlapping Tilted Polaroid Cards Cutting Across Giant Letters */}
        <div className="relative z-10 -mt-4 sm:-mt-10 lg:-mt-16 mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-5 items-center justify-items-center">
          {featuredPolaroids.map(({ reel, tilt }, idx) => (
            <motion.button
              key={reel.id}
              type="button"
              onClick={() => setActiveReel(reel)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative w-full max-w-[280px] bg-white p-3 pb-10 rounded-[6px] shadow-[0_28px_60px_rgba(0,0,0,0.55)] transition-all duration-300 hover:rotate-0 hover:scale-105 hover:z-30 cursor-pointer text-start focus:outline-none ${tilt}`}
            >
              {/* Crisp Natural Full-Color Photo Area inside Polaroid (Zero Dark Wash) */}
              <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-black">
                <img
                  src={reel.thumbnail}
                  alt={reel.title[locale]}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#FF0E0E] text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current ms-0.5" />
                  </span>
                </div>
                <span className="absolute top-2.5 end-2.5 rounded-full bg-[#FFD23F] border border-black px-2.5 py-0.5 text-[10px] font-extrabold text-black shadow-xs">
                  {reel.metrics[locale].split("·")[0].trim()}
                </span>
              </div>

              {/* Handwritten-Feel Polaroid Bottom Lip Caption */}
              <div className="mt-3 px-1 flex items-center justify-between gap-2">
                <span className="font-display text-base text-black truncate">
                  {reel.brand}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF0E0E] shrink-0">
                  {reel.duration}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Slide 2 Delicate Curved Pointer & CTA */}
        <div className="mt-14 md:mt-20 flex flex-col items-center text-center gap-5">
          <div className="flex flex-col items-center gap-1 text-white/60">
            <svg
              width="48"
              height="36"
              viewBox="0 0 48 36"
              fill="none"
              className="text-white/45"
              aria-hidden="true"
            >
              <path
                d="M 8 32 Q 10 8 40 6"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M 34 2 L 41 6 L 35 11"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[11px] font-semibold tracking-wider text-white/65">
              {isAr ? "اضغط لمشاهدة كل فيديو →" : "Click to Watch Each Reel →"}
            </span>
          </div>

          <Link
            href="/our-work"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FF0E0E] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-[#FAF8F3] hover:text-black"
          >
            <span>{isAr ? "تصفح المعرض الكامل" : "View Full Portfolio"}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <ReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </section>
  );
}
