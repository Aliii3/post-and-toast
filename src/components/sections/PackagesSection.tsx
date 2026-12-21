"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight, Globe2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { countries, packagesData, getCopy, heroReels } from "@/data/content";

export function PackagesSection() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const copy = getCopy(locale);

  const [selectedCountry, setSelectedCountry] = useState<"EG" | "SA" | "US">("EG");
  const [openRow, setOpenRow] = useState<string | null>(null);

  const activeCountry = countries.find((c) => c.code === selectedCountry) ?? countries[0];
  const filteredPackages = packagesData.filter((p) => p.countryCode === selectedCountry);

  const cardPhotos = [
    "/images/ig/ig-01.jpg",
    "/images/ig/ig-07.jpg",
    "/images/ig/ig-10.jpg",
  ];

  // Crisp, lively editorial color-blocking matching Rebel Riot's colorful stacked cards
  const cardThemes = [
    {
      wrap: "bg-[#FFD23F] text-black border-2 border-black",
      divider: "border-black/18",
      subText: "text-black/75",
      badge: "bg-[#FF0E0E] text-white",
      cta: "bg-black text-white hover:bg-[#FF0E0E]",
    },
    {
      wrap: "bg-[#FF0E0E] text-white border-2 border-white/20 shadow-[0_24px_60px_rgba(255,14,14,0.24)]",
      divider: "border-white/25",
      subText: "text-white/90",
      badge: "bg-[#FFD23F] text-black",
      cta: "bg-black text-white hover:bg-white hover:text-black",
    },
    {
      wrap: "bg-[#7CC4FA] text-black border-2 border-black",
      divider: "border-black/18",
      subText: "text-black/75",
      badge: "bg-black text-white",
      cta: "bg-black text-white hover:bg-[#FF0E0E]",
    },
  ];

  return (
    <section id="packages" className="scroll-mt-24">
      {/* Top Cream Intro with 3 Square Natural Photos & Highlighted Keyword */}
      <div className="bg-[#FAF8F3] section-space">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto max-w-xl grid grid-cols-3 gap-3.5 sm:gap-4">
              {heroReels.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="aspect-square overflow-hidden rounded-[14px] border-2 border-black/12 bg-white shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.brand}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ))}
            </div>

            <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[0.22em] text-black/55">
              {isAr ? "الباقات والخدمات" : "THE SERVICES & PACKAGES"}
            </p>

            <h2 className="mt-4 display-heading text-3xl sm:text-5xl lg:text-[3.35rem] text-[#0A0A0A] leading-[1.06]">
              {isAr ? (
                <>
                  أي شخص يمكنه تصوير فيديو... نحن نصنع إعلانات تُحدث{" "}
                  <span className="inline-block bg-[#FF0E0E] text-white px-3 py-0.5 rounded-lg">
                    ضجة
                  </span>{" "}
                  — وتجعل منافسيك يتوترون
                </>
              ) : (
                <>
                  Anyone Can Shoot a Video... We Craft UGC That Sparks{" "}
                  <span className="inline-block bg-[#FF0E0E] text-white px-3 py-0.5 rounded-lg">
                    RIOTS
                  </span>{" "}
                  — &amp; Makes Your Competition Sweat
                </>
              )}
            </h2>

            {/* Country / Currency Toggle Pill */}
            <div className="mt-9 flex justify-center">
              <div
                className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white p-1.5 border border-black/15 shadow-xs"
                role="tablist"
                aria-label="Select Country"
              >
                {countries.map((country) => {
                  const isActive = country.code === selectedCountry;
                  return (
                    <button
                      key={country.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCountry(country.code)}
                      className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                        isActive
                          ? "bg-black text-white"
                          : "text-black/75 hover:bg-[#FAF8F3] hover:text-black"
                      }`}
                    >
                      <span className="text-base leading-none">{country.flag}</span>
                      <span>{country.name[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pitch-Black Giant "SERVICES" + Colorful Stacked Horizontal Cards */}
      <div className="bg-[#0A0A0A] pt-14 pb-20 sm:pb-24 lg:pb-28 overflow-hidden">
        <div className="site-container">
          <p
            className="giant-backdrop-word text-center text-[#FAF8F3] text-[clamp(3.3rem,13vw,11.5rem)] leading-[0.84]"
            aria-hidden="true"
          >
            {isAr ? "الباقات" : "SERVICES"}
          </p>

          <div className="relative z-10 -mt-4 sm:-mt-8 lg:-mt-14 mx-auto max-w-5xl">
            <AnimatePresence mode="wait">
              {activeCountry.hasPackages ? (
                <motion.div
                  key={selectedCountry}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {filteredPackages.map((pkg, idx) => {
                    const theme = cardThemes[idx % cardThemes.length];
                    return (
                      <div
                        key={pkg.id}
                        className={`rounded-[26px] sm:rounded-[30px] p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${theme.wrap}`}
                      >
                        {/* Left Column */}
                        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-3">
                              <h3 className="display-heading text-3xl sm:text-4xl">
                                {pkg.title[locale]}
                              </h3>
                              {pkg.isPopular && (
                                <span className="rounded-full bg-[#FFD23F] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-black">
                                  {copy.packages.popular}
                                </span>
                              )}
                            </div>
                            <p className={`text-sm font-medium ${theme.subText}`}>
                              {pkg.description[locale]}
                            </p>
                          </div>

                          {/* Expandable "+" Deliverable Rows */}
                          <div className={`divide-y border-y ${theme.divider}`}>
                            {pkg.features[locale].slice(0, 4).map((feat, fIdx) => {
                              const rowKey = `${pkg.id}-${fIdx}`;
                              const isOpen = openRow === rowKey;
                              return (
                                <div key={rowKey}>
                                  <button
                                    type="button"
                                    onClick={() => setOpenRow(isOpen ? null : rowKey)}
                                    className="flex w-full items-center justify-between gap-3 py-3 text-start text-xs sm:text-sm font-bold cursor-pointer"
                                  >
                                    <span>{feat}</span>
                                    {isOpen ? (
                                      <Minus className="h-4 w-4 shrink-0 opacity-75" />
                                    ) : (
                                      <Plus className="h-4 w-4 shrink-0 opacity-75" />
                                    )}
                                  </button>
                                  {isOpen && (
                                    <p className={`pb-3 text-xs leading-relaxed ${theme.subText}`}>
                                      {isAr
                                        ? "يشمل الإشراف الإبداعي الكامل وضمان الجودة والتسليم الجاهز للإعلانات الممولة."
                                        : "Includes end-to-end creative direction, creator coordination, and ad-ready vertical delivery."}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          <div className="pt-1">
                            <Link
                              href={`/payment-checkout?pkg=${pkg.id}`}
                              className={`group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] transition ${theme.cta}`}
                            >
                              <span>{copy.packages.cta}</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          </div>
                        </div>

                        {/* Right Column: Clean Natural Photo + Floating Price Pill */}
                        <div className="lg:col-span-6">
                          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-black shadow-lg">
                            <img
                              src={cardPhotos[idx % cardPhotos.length]}
                              alt={pkg.title[locale]}
                              className="h-full w-full object-cover object-center"
                            />
                            <span
                              className={`absolute top-3 sm:top-4 end-3 sm:end-4 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow-lg ${theme.badge}`}
                              dir="ltr"
                            >
                              {isAr ? "تبدأ من " : "STARTING AT "}
                              {pkg.price} {pkg.currency}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="global-custom"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-[28px] bg-[#FAF8F3] text-black p-10 sm:p-14 text-center space-y-6 shadow-2xl"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF0E0E] text-white">
                    <Globe2 className="h-7 w-7" />
                  </div>
                  <h3 className="display-heading text-3xl sm:text-4xl text-black">
                    {copy.packages.customTitle}
                  </h3>
                  <p className="mx-auto max-w-xl text-base text-black/70 leading-relaxed">
                    {copy.packages.customDescription}
                  </p>
                  <div className="pt-2">
                    <a
                      href="#contact-us"
                      className="group inline-flex items-center gap-2 rounded-full bg-[#FF0E0E] px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-black"
                    >
                      <span>{copy.packages.customCta}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
