"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { WavyRibbon } from "@/components/WavyRibbon";

export function HeroSection() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <section className="relative bg-[#FAF8F3] text-[#0A0A0A] overflow-hidden">
      <div className="site-container pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-black shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#FF0E0E]" />
              <span>{isAr ? "وكالة UGC · القاهرة، مصر" : "UGC AGENCY · CAIRO & MENA"}</span>
            </div>

            <h1 className="display-heading text-[2.65rem] sm:text-[3.6rem] lg:text-[4.15rem] xl:text-[4.6rem] text-[#0A0A0A]">
              {isAr ? (
                <>
                  إعلانات <span className="text-[#FF0E0E]">UGC</span> تسرق الأنظار وتضاعف مبيعاتك
                </>
              ) : (
                <>
                  UGC Ads That Turn Scrolls Into{" "}
                  <span className="relative inline-block text-[#FF0E0E]">
                    Obsession.
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg lg:text-[1.15rem] font-medium leading-relaxed text-black/70 max-w-xl">
              {isAr
                ? "نربط علامتك التجارية بصناع محتوى حقيقيين وليس مجرد مؤثرين — فيديوهات أصلية مصممة لرفع النقر وخفض تكلفة الإعلانات."
                : "We match your brand with real creators, not influencers. Scroll-stopping vertical ads built for TikTok, Reels, and Meta that slash CPA and boost ROAS."}
            </p>

            {/* Primary Pill CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#packages"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FF0E0E] px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_12px_28px_rgba(255,14,14,0.28)] transition hover:bg-black"
              >
                <span>{isAr ? "ابدأ حملتك الآن" : "Start Your Campaign"}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <Link
                href="/our-work"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border-[1.5px] border-black bg-white px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-black transition hover:bg-black hover:text-white"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{isAr ? "شاهد أعمالنا" : "Explore Our Work"}</span>
              </Link>
            </div>

            {/* Clean Aligned Quick Proof Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/10 max-w-md">
              <div>
                <p className="display-heading text-2xl sm:text-3xl text-black" dir="ltr">
                  350+
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wider text-black/55 mt-0.5">
                  {isAr ? "فيديو منتج" : "UGC Ads"}
                </p>
              </div>
              <div>
                <p className="display-heading text-2xl sm:text-3xl text-[#FF0E0E]" dir="ltr">
                  3.8x
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wider text-black/55 mt-0.5">
                  {isAr ? "متوسط العائد" : "Avg ROAS"}
                </p>
              </div>
              <div>
                <p className="display-heading text-2xl sm:text-3xl text-black" dir="ltr">
                  250+
                </p>
                <p className="text-[11px] font-bold uppercase tracking-wider text-black/55 mt-0.5">
                  {isAr ? "صانع محتوى" : "Creators"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Vivid Natural-Color Real @postandtoast.ugc Collage (6 cols) — ZERO Muddy Tints */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-2.5 sm:gap-4 items-stretch">
              {/* Tall Primary Real Creator Shoot */}
              <div className="col-span-7 relative overflow-hidden rounded-[20px] sm:rounded-[26px] border-2 border-black bg-white shadow-[0_20px_50px_rgba(0,0,0,0.09)] aspect-[4/5]">
                <img
                  src="/images/ig/ig-07.jpg"
                  alt="Post & Toast Creators Shoot"
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute top-2.5 sm:top-3.5 start-2.5 sm:start-3.5 inline-flex items-center gap-1 rounded-full bg-[#FFD23F] border border-black px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold text-black shadow-sm">
                  <Sparkles className="h-3 w-3" />
                  {isAr ? "صناع محتوى" : "Real Creators"}
                </span>
                <span className="absolute bottom-2.5 sm:bottom-3.5 end-2.5 sm:end-3.5 rounded-full bg-[#FF0E0E] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold text-white shadow-sm">
                  +182% CTR
                </span>
              </div>

              {/* Right Stacked 2 Crisp Colorful Reels */}
              <div className="col-span-5 grid grid-rows-2 gap-2.5 sm:gap-4">
                <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] border-2 border-black bg-white shadow-md">
                  <img
                    src="/images/ig/ig-02.jpg"
                    alt="Zeina Arafa Food UGC"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-2.5 start-2.5 rounded-full bg-[#7CC4FA] border border-black px-2.5 py-0.5 text-[10px] font-extrabold text-black">
                    {isAr ? "مطاعم" : "Food UGC"}
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-[22px] border-2 border-black bg-white shadow-md">
                  <img
                    src="/images/ig/ig-08.jpg"
                    alt="Aly Farouk Fashion UGC"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-2.5 start-2.5 rounded-full bg-white border border-black px-2.5 py-0.5 text-[10px] font-extrabold text-black">
                    {isAr ? "أزياء" : "Fashion"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Vibrant Signature Wavy Crimson Marquee Ribbon */}
      <WavyRibbon
        text="Break the Rules  ★  Where Bold Ideas Go Viral  ★  Post & Toast UGC"
        bgColor="#FF0E0E"
        textColor="#FFFFFF"
        topBgColor="#FAF8F3"
        bottomBgColor="#FFFFFF"
      />
    </section>
  );
}
