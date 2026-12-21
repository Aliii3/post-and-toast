"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { StepItem } from "@/data/content";

interface HowItWorksProps {
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  steps: StepItem[];
  theme?: "light" | "dark" | "crimson";
}

const badgeColors = [
  "bg-[#FF0E0E] text-white",
  "bg-[#FFD23F] text-black",
  "bg-[#7CC4FA] text-black",
  "bg-[#FF6B35] text-white",
  "bg-black text-white",
];

export function HowItWorks({
  title,
  description,
  ctaText,
  ctaHref,
  imageSrc,
  imageAlt,
  steps,
  theme = "light",
}: HowItWorksProps) {
  const { locale } = useLanguage();
  const isDark = theme === "dark";
  const isExternalAnchor = ctaHref.startsWith("#");

  return (
    <section
      className={`section-space ${
        isDark ? "bg-[#0A0A0A] text-white" : "bg-[#FAF8F3] text-[#0A0A0A]"
      }`}
    >
      <div className="site-container">
        {/* Clean Aligned Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b ${
            isDark ? "border-white/15" : "border-black/12"
          }`}
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] opacity-70">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF0E0E]" />
              <span>{locale === "ar" ? "آلية العمل" : "OUR PROCESS"}</span>
            </div>

            <h2 className="display-heading text-3xl sm:text-5xl lg:text-[3.35rem] flex flex-wrap items-center gap-x-3 gap-y-2">
              <span>{title}</span>
              <span className="inline-block h-9 w-16 sm:h-11 sm:w-20 overflow-hidden rounded-xl border border-black/15 align-middle shadow-sm">
                <img src={imageSrc} alt="" className="h-full w-full object-cover" />
              </span>
            </h2>
          </div>

          <p
            className={`text-sm sm:text-base leading-relaxed max-w-sm lg:text-end ${
              isDark ? "text-white/75" : "text-black/65"
            }`}
          >
            {description}
          </p>
        </div>

        {/* Aligned 5 / 7 Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Full-Color Real Photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="overflow-hidden rounded-[24px] border-2 border-black/12 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>

            <div>
              {isExternalAnchor ? (
                <a
                  href={ctaHref}
                  className={`group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] transition ${
                    isDark
                      ? "bg-[#FF0E0E] text-white hover:bg-white hover:text-black"
                      : "bg-[#FF0E0E] text-white hover:bg-black"
                  }`}
                >
                  <span>{ctaText}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <Link
                  href={ctaHref}
                  className={`group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] transition ${
                    isDark
                      ? "bg-[#FF0E0E] text-white hover:bg-white hover:text-black"
                      : "bg-[#FF0E0E] text-white hover:bg-black"
                  }`}
                >
                  <span>{ctaText}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Crisp Color-Coded 01–05 Steps */}
          <div className="lg:col-span-7 space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`flex items-start gap-5 rounded-[20px] p-5 sm:p-6 border transition ${
                  isDark
                    ? "bg-[#141414] border-white/10 hover:border-white/25"
                    : "bg-white border-black/10 shadow-xs hover:border-black/25"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tabular-nums ${
                    badgeColors[index % badgeColors.length]
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
                    {step.title[locale]}
                  </h3>
                  <p
                    className={`text-sm sm:text-[0.95rem] leading-relaxed ${
                      isDark ? "text-white/75" : "text-black/65"
                    }`}
                  >
                    {step.description[locale]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
