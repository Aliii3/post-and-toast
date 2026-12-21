"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function SubHeroSection() {
  const { locale, isRtl } = useLanguage();
  const isAr = locale === "ar";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-white">
      {/* Centered Bold Manifesto with Vibrant Multi-Color Sticker Pills */}
      <div className="section-space">
        <div className="site-container">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-black/55">
              {isAr ? "عن وكالة بوست آند توست" : "ABOUT POST & TOAST AGENCY"}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-5"
            >
              <h2 className="display-heading text-[2.25rem] sm:text-[3.4rem] lg:text-[4.35rem] text-[#0A0A0A] leading-[1.06]">
                {isAr ? (
                  <>
                    نصنع إعلانات جريئة،
                    <br />
                    بصريات تخطف الأنظار،
                    <br />
                    وحملات تصنع الضجة
                  </>
                ) : (
                  <>
                    We Craft Daring
                    <br />
                    UGC, Eye-Popping
                    <br />
                    Visuals, &amp; Campaigns
                    <br />
                    That Make Noise
                  </>
                )}
              </h2>

              {/* Vibrant Rebel-Riot Style Floating Multi-Color Sticker Pills */}
              <span className="hidden sm:inline-block absolute top-[20%] left-[8%] lg:left-[14%] -rotate-3 rounded-full bg-[#FFD23F] border border-black px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-sm">
                {isAr ? "إعلانات UGC" : "UGC Ads"}
              </span>
              <span className="hidden sm:inline-block absolute top-[46%] right-[6%] lg:right-[12%] rotate-2 rounded-full bg-[#7CC4FA] border border-black px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-sm">
                {isAr ? "استراتيجية الإبداع" : "Brand Strategy"}
              </span>
              <span className="hidden sm:inline-block absolute bottom-[12%] left-[12%] lg:left-[20%] -rotate-2 rounded-full bg-[#FF0E0E] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                {isAr ? "صناعة المحتوى" : "Content Creation"}
              </span>
            </motion.div>

            {/* Mobile Sticker Row */}
            <div className="mt-5 flex sm:hidden flex-wrap justify-center gap-2">
              <span className="rounded-full bg-[#FFD23F] border border-black px-3.5 py-1 text-[11px] font-extrabold text-black">
                {isAr ? "إعلانات UGC" : "UGC Ads"}
              </span>
              <span className="rounded-full bg-[#7CC4FA] border border-black px-3.5 py-1 text-[11px] font-extrabold text-black">
                {isAr ? "استراتيجية الإبداع" : "Brand Strategy"}
              </span>
              <span className="rounded-full bg-[#FF0E0E] px-3.5 py-1 text-[11px] font-extrabold text-white">
                {isAr ? "صناعة المحتوى" : "Content Creation"}
              </span>
            </div>

            <p className="mt-6 text-lg sm:text-xl font-bold italic text-black/80">
              {isAr ? "(لأن المحتوى العادي ممل)" : "(because ordinary is boring)"}
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-black/65">
              {isAr
                ? "نجمع بين كتابة النصوص الإعلانية المقنعة، اختيار أمهر صناع المحتوى، والمونتاج المصمم خصيصاً لخوارزميات تيك توك وميتا — لتحويل المشاهدين إلى عملاء حقيقيين."
                : "We pair conversion-first scripts, 250+ handpicked creators, and native-feed editing engineered for TikTok, Reels, and Meta—so your ads stop the scroll, slash CPA, and actually sell."}
            </p>

            <div className="mt-8">
              <a
                href="#packages"
                className="group inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#FF0E0E]"
              >
                <span>{isAr ? "كيف نساعدك" : "How We Can Help"}</span>
                <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Perfectly Aligned Split Asymmetric Bento on Site Container */}
      <div className="pb-16 sm:pb-20 lg:pb-24">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Vivid #FF0E0E Red Manifesto Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 rounded-[28px] bg-[#FF0E0E] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#FFD23F] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-black">
                  {isAr ? "أسلوبنا" : "THE APPROACH"}
                </span>
                <h3 className="display-heading text-3xl sm:text-4xl lg:text-[2.85rem] text-white leading-[1.06]">
                  {isAr
                    ? "شاهد كيف نحوّل الأفكار إلى ضجة—"
                    : "See How We Turn Ideas into VIRAL HITS—"}
                </h3>
              </div>

              <div className="space-y-6">
                <p className="text-sm sm:text-base leading-relaxed text-white/90">
                  {isAr
                    ? "أكثر من 350 فيديو UGC تم إنتاجه لعلامات سريعة النمو في مصر والسعودية والعالم، بزيادة 150% في معدل النقر وخفض 50% في تكلفة الاستحواذ."
                    : "350+ high-converting UGC reels shipped for ambitious brands across Egypt, KSA, and global markets—driving an average 150% CTR lift and 50% lower cost per click."}
                </p>

                <Link
                  href="/our-work"
                  className="group inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-black"
                >
                  <span>{isAr ? "استكشف الأعمال" : "Explore the Work"}</span>
                  <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </div>
            </motion.div>

            {/* Right Clean Full-Color Real IG Photo Grid (Zero Dark Muddy Wash) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5"
            >
              <div className="sm:col-span-6 overflow-hidden rounded-[26px] border border-black/10 bg-[#FAF8F3] min-h-[280px]">
                <img
                  src="/images/ig/ig-03.jpg"
                  alt="UGC for your brand with Post & Toast"
                  className="h-full w-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="sm:col-span-6 grid grid-rows-2 gap-5">
                <div className="overflow-hidden rounded-[26px] border border-black/10 bg-[#FAF8F3] max-h-[235px]">
                  <img
                    src="/images/ig/ig-10.jpg"
                    alt="Food & Restaurant UGC Campaign"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="overflow-hidden rounded-[26px] border border-black/10 bg-[#FAF8F3] max-h-[235px]">
                  <img
                    src="/images/ig/ig-09.jpg"
                    alt="Beauty & Haircare UGC Campaign"
                    className="h-full w-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
