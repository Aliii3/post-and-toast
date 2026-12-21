"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { categories, creationsData, getCopy, heroReels, type CreationItem } from "@/data/content";
import { ReelModal } from "@/components/ReelModal";
import { ExploreCreations } from "@/components/sections/ExploreCreations";
import { FeedbackSection } from "@/components/sections/FeedbackSection";

export default function OurWorkPage() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const copy = getCopy(locale);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(8);
  const [activeReel, setActiveReel] = useState<CreationItem | null>(null);

  const filtered =
    selectedCategory === "all"
      ? creationsData
      : creationsData.filter((item) => item.categoryId === selectedCategory);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const getCategoryLabel = (categoryId: string) =>
    categories.find((c) => c.id === categoryId)?.label[locale] ?? categoryId;

  return (
    <div className="bg-[#FAF8F3]">
      {/* Slide 2: 3-Panel Split Photo Collage Hero + Giant Edge-to-Edge "PORTFOLIO" */}
      <section className="relative bg-[#0A0A0A] overflow-hidden">
        <div className="grid grid-cols-12 h-[360px] sm:h-[440px] lg:h-[520px]">
          <div className="col-span-3 relative overflow-hidden">
            <img
              src={heroReels[0].image}
              alt="Fashion UGC"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="col-span-6 relative overflow-hidden border-x border-black">
            <img
              src="/images/ig/ig-07.jpg"
              alt="Featured Creator Campaign"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="col-span-3 relative overflow-hidden">
            <img
              src={heroReels[1].image}
              alt="Food UGC"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0A0A] via-black/40 to-transparent" />

        <div className="absolute bottom-0 inset-x-0 z-10 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="giant-backdrop-word text-center text-[#FAF8F3] text-[clamp(3.3rem,13.5vw,12rem)] leading-[0.82]"
          >
            {isAr ? "أعمالنا" : "PORTFOLIO"}
          </motion.h1>
        </div>
      </section>

      {/* Slide 2: Asymmetric Editorial Manifesto on #FAF8F3 Cream */}
      <section className="section-space bg-[#FAF8F3]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="display-heading text-3xl sm:text-4xl lg:text-[3.25rem] text-[#141414] leading-[1.08]">
                {isAr
                  ? "هنا ينتهي المحتوى الممل. أعمالنا جريئة، ملفتة، ولا تعتذر — وتحقق نتائج حقيقية."
                  : "This is Where Safe Ads Go to Die. Our Work is Bold, Loud, Unapologetic — & It Gets Results."}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-black/65 max-w-lg">
                {copy.workPage.heroDesc}
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-[300px] aspect-square overflow-hidden rounded-[12px] border border-black/15 shadow-lg">
                <img
                  src={heroReels[5].image}
                  alt="Editorial UGC Frame"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 2: Pitch-Black "OUR WORK" Polaroid Collage */}
      <ExploreCreations />

      {/* Full Filterable iPhone Video Gallery */}
      <section className="section-space bg-[#FAF8F3]">
        <div className="site-container">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setVisibleCount(8);
                  }}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition cursor-pointer ${
                    isActive
                      ? "bg-[#FF0E0E] text-white shadow-sm"
                      : "bg-white border border-black/15 text-black/75 hover:bg-black hover:text-white"
                  }`}
                >
                  {cat.label[locale]}
                </button>
              );
            })}
          </div>

          {visibleItems.length > 0 ? (
            <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
              {visibleItems.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <div className="relative w-full max-w-[260px] aspect-[9/17] rounded-[36px] bg-[#0B0B0B] p-[7px] shadow-[0_22px_50px_rgba(0,0,0,0.14)] ring-1 ring-black/15 transition-transform duration-300 group-hover:-translate-y-1.5">
                    <div className="relative h-full w-full overflow-hidden rounded-[29px] bg-black">
                      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 h-4 w-16 rounded-full bg-black" />
                      <img
                        src={reel.thumbnail}
                        alt={reel.title[locale]}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/15" />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF0E0E] text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-6 w-6 fill-current ms-0.5" />
                        </span>
                      </div>

                      <div className="absolute bottom-3.5 inset-x-3 flex items-center justify-between gap-2">
                        <span className="truncate rounded-full bg-[#FF0E0E] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                          {reel.metrics[locale]}
                        </span>
                        <span className="rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-mono text-white shrink-0">
                          {reel.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-1">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-black">
                      {getCategoryLabel(reel.categoryId)}
                    </p>
                    <p className="text-xs font-medium text-black/55">
                      {reel.brand} · {reel.title[locale]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-16 text-center text-base font-medium text-black/60">
              {copy.workPage.empty}
            </p>
          )}

          {hasMore && (
            <div className="mt-14 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 8)}
                className="rounded-full bg-black px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#FF0E0E] cursor-pointer"
              >
                {copy.workPage.loadMore}
              </button>
            </div>
          )}
        </div>
      </section>

      <FeedbackSection />
      <ReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </div>
  );
}
