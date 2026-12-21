"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function WhyUgcSection() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  const rows = isAr
    ? [
        {
          leftStat: "92%",
          leftText: "من العملاء يبحثون عن تجارب وآراء حقيقية من مستخدمين قبل الشراء",
          rightStat: "60%",
          rightText: "من المستهلكين يثقون بتجارب العملاء أكثر من الإعلانات التقليدية",
        },
        {
          leftStat: "87%",
          leftText: "من العلامات التجارية الرائدة تعتمد على UGC لمشاركة محتوى أصيل",
          rightStat: "64%",
          rightText: "من المتسوقين يشاهدون فيديوهات مراجعة للمنتج قبل إتمام الطلب",
        },
        {
          leftStat: "72%",
          leftText: "من العلامات تؤكد أن UGC يبني ثقة أعمق ويضاعف ارتباط الجمهور",
          rightStat: "50%",
          rightText: "من الجمهور يفضلون العلامات التي تبدو إنسانية وقريبة على التواصل",
        },
      ]
    : [
        {
          leftStat: "92%",
          leftText: "Customers look for real reviews and authentic demos from everyday people",
          rightStat: "60%",
          rightText: "Consumers trust real customer stories more than flashy studio ads",
        },
        {
          leftStat: "87%",
          leftText: "Of fast-growing brands leverage UGC to share genuine product proof",
          rightStat: "64%",
          rightText: "Shoppers seek out short-form video reviews right before checkout",
        },
        {
          leftStat: "72%",
          leftText: "Brands report higher buyer trust and stronger paid-social ROAS",
          rightStat: "50%",
          rightText: "Consumers want relatable, human storytelling from brands they follow",
        },
      ];

  return (
    <section className="bg-white border-y border-black">
      {/* Inspo 1: Full-Width Pitch-Black "DID YOU KNOW? 93%" Banner */}
      <div className="bg-black text-white border-b border-black">
        <div className="site-container py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FF0E0E]">
              {isAr ? "هل تعلم؟" : "DID YOU KNOW?"}
            </p>
            <p className="text-base sm:text-lg font-normal text-white/85 leading-relaxed">
              {isAr
                ? "من المستهلكين يؤمنون بأن المحتوى الذي يصنعه المستخدمون (UGC) يساعدهم بشكل مباشر عند اتخاذ قرار الشراء."
                : "of customers believe User-Generated Content is genuinely helpful when making a purchase decision."}
            </p>
          </div>

          <div className="flex items-baseline gap-2 shrink-0" dir="ltr">
            <span className="display-heading text-6xl sm:text-7xl lg:text-[5.5rem] text-white leading-none">
              93%
            </span>
            <span className="h-3.5 w-3.5 rounded-full bg-[#FF0E0E]" />
          </div>
        </div>
      </div>

      {/* Inspo 1: Swiss Editorial Bordered "WHY UGC?" 2x3 Brand vs Consumer Matrix */}
      <div className="site-container py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-x border-black/15">
          {/* Left Column: Giant "WHY UGC?" + Editorial Photo */}
          <div className="lg:col-span-4 flex flex-col justify-between p-7 sm:p-10 gap-8 bg-[#FAFAFA]">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FF0E0E]">
                <span className="h-2 w-2 rounded-[2px] bg-[#FF0E0E]" />
                {isAr ? "لماذا UGC؟" : "THE PROOF"}
              </span>
              <h2 className="display-heading text-4xl sm:text-5xl lg:text-[3.5rem] text-black leading-[1.05]">
                {isAr ? "لماذا محتوى UGC؟" : "WHY UGC?"}
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/15 bg-white">
              <img
                src="/images/ig/ig-04.jpg"
                alt="Real Post & Toast UGC Unboxing"
                className="w-full aspect-[4/3] object-cover object-top"
              />
            </div>

            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-black/45">
              {isAr ? "دراسة سوق بوست آند توست" : "BY POST & TOAST STUDIO"}
            </p>
          </div>

          {/* Center Vertical Black Editorial Ribbon Divider (Inspo 1 Signature) */}
          <div
            className="hidden lg:flex lg:col-span-1 bg-black text-white items-center justify-center overflow-hidden select-none"
            aria-hidden="true"
          >
            <div className="whitespace-nowrap -rotate-90 text-[10px] font-extrabold uppercase tracking-[0.28em] text-white/90 flex items-center gap-6">
              <span>WHY IS UGC IMPORTANT?</span>
              <span className="text-[#FF0E0E]">●</span>
              <span>WHY IS UGC IMPORTANT?</span>
              <span className="text-[#FF0E0E]">●</span>
              <span>WHY IS UGC IMPORTANT?</span>
            </div>
          </div>

          {/* Right Column: [ BRANDS ] | [ CLIENTS ] 2x3 Bordered Grid */}
          <div className="lg:col-span-7 flex flex-col bg-white border-t lg:border-t-0 border-black/15">
            {/* Pill Headers Row */}
            <div className="grid grid-cols-2 border-b border-black/15">
              <div className="py-4 sm:py-6 px-2 sm:px-4 flex justify-center items-center border-e border-black/15">
                <span className="rounded-full border border-black px-3.5 sm:px-6 py-1 sm:py-1.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-black">
                  {isAr ? "العلامات التجارية" : "BRANDS"}
                </span>
              </div>
              <div className="py-4 sm:py-6 px-2 sm:px-4 flex justify-center items-center">
                <span className="rounded-full border border-[#FF0E0E] bg-[#FF0E0E] px-3.5 sm:px-6 py-1 sm:py-1.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white">
                  {isAr ? "المستهلكون" : "CONSUMERS"}
                </span>
              </div>
            </div>

            {/* 3 Stat Rows */}
            <div className="flex-1 divide-y divide-black/15">
              {rows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-2">
                  <div className="p-4 sm:p-7 text-center space-y-2 border-e border-black/15 flex flex-col justify-center">
                    <p
                      className="display-heading text-2xl sm:text-4xl text-black tabular-nums"
                      dir="ltr"
                    >
                      {row.leftStat}
                    </p>
                    <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wide leading-relaxed text-black/65 max-w-[26ch] mx-auto">
                      {row.leftText}
                    </p>
                  </div>

                  <div className="p-4 sm:p-7 text-center space-y-2 flex flex-col justify-center">
                    <p
                      className="display-heading text-2xl sm:text-4xl text-[#FF0E0E] tabular-nums"
                      dir="ltr"
                    >
                      {row.rightStat}
                    </p>
                    <p className="text-[10px] sm:text-xs font-medium uppercase tracking-wide leading-relaxed text-black/65 max-w-[26ch] mx-auto">
                      {row.rightText}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
