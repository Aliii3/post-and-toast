"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { useLanguage } from "@/context/LanguageContext";

export function FloatingWhatsApp() {
  const { locale, isRtl } = useLanguage();
  const label = locale === "ar" ? "تحدث معنا عبر واتساب" : "Chat on WhatsApp";
  const href = `https://api.whatsapp.com/send/?phone=%2B${brandConfig.whatsappNumber}&type=phone_number&app_absent=0`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={`fixed bottom-4 sm:bottom-6 ${
        isRtl ? "left-4 sm:left-6" : "right-4 sm:right-6"
      } z-40 group flex items-center gap-2.5 rounded-full bg-black p-3.5 sm:px-4 sm:py-3 text-sm font-bold text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] border border-[#FF0E0E]/60 transition-all duration-200 hover:bg-[#FF0E0E] hover:scale-105`}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF0E0E] opacity-85 group-hover:bg-white" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF0E0E] group-hover:bg-white" />
      </span>
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
