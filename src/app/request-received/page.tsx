"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/data/content";

export default function RequestReceivedPage() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  return (
    <section className="min-h-[72vh] flex items-center justify-center bg-[#FAFAFA] px-6 py-20">
      <div className="max-w-xl w-full rounded-[26px] border border-black/15 bg-white p-10 sm:p-14 text-center space-y-6 shadow-xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FF0E0E] text-white">
          <CheckCircle2 className="h-10 w-10 stroke-[2.5]" />
        </div>
        <h1 className="display-heading text-3xl sm:text-4xl text-black">
          {copy.statusPages.requestTitle}
        </h1>
        <p className="text-base text-black/75 leading-relaxed">
          {copy.statusPages.requestBody}
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-w-[220px] items-center justify-center rounded-xl bg-black px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-[#FF0E0E]"
          >
            {copy.statusPages.backHome}
          </Link>
        </div>
      </div>
    </section>
  );
}
