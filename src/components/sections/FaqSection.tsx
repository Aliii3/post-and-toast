"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy, type FaqItem } from "@/data/content";

interface FaqSectionProps {
  items: FaqItem[];
  title?: string;
  description?: string;
}

export function FaqSection({ items, title, description }: FaqSectionProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="section-space bg-white scroll-mt-20">
      <div className="site-container">
        <div className="mx-auto max-w-4xl">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="display-heading text-3xl sm:text-4xl lg:text-[3.1rem] text-black">
              {title ?? copy.faq.title}
            </h2>
            <p className="text-base sm:text-lg font-medium leading-relaxed text-black/70">
              {description ?? copy.faq.description}
            </p>
          </div>

          <div className="mt-10 lg:mt-14 space-y-4">
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-[14px] border transition-colors ${
                    isOpen
                      ? "border-[#FF0E0E] bg-[#FF0E0E]/[0.03]"
                      : "border-black/15 bg-white hover:border-black/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 sm:px-7 py-5 text-start cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-extrabold text-black">
                      {item.question[locale]}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen ? "bg-[#FF0E0E] text-white" : "bg-[#F3F4F6] text-black"
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="px-6 sm:px-7 pb-6 pt-0 text-sm sm:text-base leading-relaxed text-black/80">
                          {item.answer[locale]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
