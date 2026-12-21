"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { testimonialsData, getCopy } from "@/data/content";

export function FeedbackSection() {
  const { locale, isRtl } = useLanguage();
  const copy = getCopy(locale);
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? testimonialsData.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === testimonialsData.length - 1 ? 0 : i + 1));

  return (
    <section className="section-space bg-black text-white border-t border-white/10">
      <div className="site-container">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="display-heading text-3xl sm:text-4xl lg:text-[3.1rem] text-white">
              {copy.feedback.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-white/70">
              {copy.feedback.description}
            </p>
          </div>

          <div className="flex items-center gap-3" dir="ltr">
            <button
              type="button"
              onClick={isRtl ? next : prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#FF0E0E] hover:bg-[#FF0E0E] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={isRtl ? prev : next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#FF0E0E] hover:bg-[#FF0E0E] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonialsData.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col justify-between rounded-[20px] p-7 border transition-all duration-300 cursor-pointer ${
                  isHighlighted
                    ? "bg-[#141414] border-[#FF0E0E] shadow-[0_20px_50px_rgba(255,14,14,0.16)]"
                    : "bg-[#0D0D0D] border-white/10 hover:border-white/30"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-display tracking-wide text-sm text-white bg-white/5 border border-white/15 rounded-lg px-3 py-1">
                      {item.company}
                    </span>
                    <Quote className="h-5 w-5 text-[#FF0E0E]/70" />
                  </div>

                  {/* 5 Crimson Stars */}
                  <div className="flex items-center gap-1 text-[#FF0E0E]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-[0.95rem] leading-relaxed text-white/85">
                    &ldquo;{item.quote[locale]}&rdquo;
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-bold text-white">{item.name[locale]}</p>
                  <p className="text-xs text-white/55 mt-0.5">{item.role[locale]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
