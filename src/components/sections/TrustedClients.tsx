"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy, trustedClients } from "@/data/content";

export function TrustedClients() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const items = [...trustedClients, ...trustedClients];

  return (
    <section className="w-full overflow-hidden border-b border-black/10 bg-white">
      <div className="site-container py-7 flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
        {/* Pin 3 Crisp Minimalist Trust Label with Crimson Starburst */}
        <div className="flex items-center gap-3.5 shrink-0 lg:pe-8 lg:border-e lg:border-black/10">
          <span className="text-[#FF0E0E] text-2xl leading-none select-none" aria-hidden="true">
            ✳
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-black">
              {copy.clients.title}
            </p>
            <p className="text-xs font-medium text-black/55 mt-0.5">
              {copy.clients.subtitle}
            </p>
          </div>
        </div>

        {/* Smooth Brand Logo Marquee */}
        <div className="w-full flex-1 overflow-hidden" dir="ltr">
          <div className="animate-marquee-x items-center gap-14 px-4">
            {items.map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex flex-col items-center justify-center shrink-0 opacity-65 hover:opacity-100 transition-opacity select-none"
              >
                <span className="font-display tracking-[0.06em] text-xl sm:text-2xl text-black whitespace-nowrap">
                  {client.name}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/40">
                  {client.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
