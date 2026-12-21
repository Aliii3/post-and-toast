"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Linkedin, Facebook, Mail, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { brandConfig } from "@/config/brand";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/data/content";

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function Footer() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  const renderSocialIcon = (icon: string) => {
    switch (icon) {
      case "instagram":
        return <Instagram className="h-5 w-5" />;
      case "tiktok":
        return <TikTokIcon className="h-5 w-5" />;
      case "linkedin":
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Facebook className="h-5 w-5" />;
    }
  };

  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="site-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" className="h-14 w-auto" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              {brandConfig.tagline[locale]}
            </p>
            <div className="space-y-2 text-sm text-white/75">
              <a
                href={`mailto:${brandConfig.email}`}
                className="flex items-center gap-2 hover:text-[#FF0E0E] transition"
              >
                <Mail className="h-4 w-4 text-[#FF0E0E]" />
                <span>{brandConfig.email}</span>
              </a>
              <a
                href={`tel:${brandConfig.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 hover:text-[#FF0E0E] transition"
                dir="ltr"
              >
                <Phone className="h-4 w-4 text-[#FF0E0E]" />
                <span>{brandConfig.phone}</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF0E0E]">
              {copy.footer.companyCol}
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-[#FF0E0E] transition">
                  {copy.footer.home}
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#FF0E0E] transition">
                  {copy.footer.about}
                </Link>
              </li>
              <li>
                <Link href="/our-work" className="hover:text-[#FF0E0E] transition">
                  {copy.footer.ourWork}
                </Link>
              </li>
              <li>
                <Link href="/#contact-us" className="hover:text-[#FF0E0E] transition">
                  {copy.footer.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF0E0E]">
              {copy.footer.exploreCol}
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <Link href="/#packages" className="hover:text-[#FF0E0E] transition">
                  {copy.footer.packages}
                </Link>
              </li>
              <li>
                <Link href="/creator" className="hover:text-[#FF0E0E] transition">
                  {copy.nav.creators}
                </Link>
              </li>
              <li>
                <Link href="/creators-info" className="hover:text-[#FF0E0E] transition">
                  {copy.footer.creators}
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#FF0E0E] transition">
                  {copy.footer.faqs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Socials */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF0E0E]">
                {copy.footer.legalCol}
              </h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <Link href="/privacy-and-policy" className="hover:text-[#FF0E0E] transition">
                    {copy.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-[#FF0E0E] transition">
                    {copy.footer.terms}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-white/60">
                {copy.footer.followUs}
              </p>
              <div className="flex items-center gap-3">
                {brandConfig.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#FF0E0E] hover:bg-[#FF0E0E] hover:text-white"
                  >
                    {renderSocialIcon(s.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>{copy.footer.copyright}</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/40">
            {brandConfig.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
