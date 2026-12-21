"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/data/content";

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const copy = getCopy(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handlePackagesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (pathname === "/") {
      document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#packages");
    }
  };

  const handleBookMeeting = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (pathname === "/") {
      document.getElementById("contact-us")?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#contact-us");
    }
  };

  const navLinks = [
    { label: copy.nav.about, href: "/about-us", active: pathname === "/about-us" },
    { label: copy.nav.ourWork, href: "/our-work", active: pathname === "/our-work" },
    { label: copy.nav.packages, href: "/#packages", onClick: handlePackagesClick, active: false },
    { label: copy.nav.creators, href: "/creator", active: pathname === "/creator" },
  ];

  return (
    <>
      {/* Smooth Spring Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 z-[60] h-[3px] origin-left bg-[#FF0E0E]"
        aria-hidden="true"
      />

      {/* Modern Floating Glass Capsule Navbar */}
      <header className="fixed top-3.5 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 rounded-full border transition-all duration-300 ${
            scrolled
              ? "max-w-[1160px] bg-white/92 backdrop-blur-xl border-black/12 shadow-[0_14px_40px_rgba(0,0,0,0.1)] px-4 sm:px-5 py-2"
              : "max-w-[1260px] bg-white/85 backdrop-blur-xl border-black/10 shadow-[0_8px_28px_rgba(0,0,0,0.06)] px-4 sm:px-6 py-2.5"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 focus:outline-none ps-1"
            aria-label="Post & Toast Home"
          >
            <BrandLogo variant="dark" className="h-8 sm:h-10 w-auto" />
          </Link>

          {/* Desktop Center Segmented Pill Nav */}
          <nav
            className="hidden lg:flex items-center gap-1 rounded-full bg-black/[0.045] p-1"
            aria-label="Primary Navigation"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={item.onClick}
                className={`rounded-full px-4 py-2 text-[0.84rem] font-bold transition-all ${
                  item.active
                    ? "bg-black text-white shadow-sm"
                    : "text-black/75 hover:bg-white hover:text-black"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.045] px-3.5 py-2 text-xs font-bold text-black transition hover:bg-black hover:text-white cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{copy.nav.switchLang}</span>
            </button>

            <Link
              href="/creators-info"
              className="rounded-full px-4 py-2 text-xs font-extrabold text-black/80 transition hover:bg-black/[0.06] hover:text-black"
            >
              {copy.nav.becomeCreator}
            </Link>

            <button
              type="button"
              onClick={handleBookMeeting}
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#FF0E0E] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_6px_18px_rgba(255,14,14,0.28)] transition hover:bg-black cursor-pointer"
            >
              <span>{copy.nav.bookMeeting}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] px-3 py-1.5 text-xs font-bold text-black cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{locale === "en" ? "عربي" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Modern Floating Mobile Sheet */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto lg:hidden mx-auto mt-2.5 max-w-[1160px] rounded-[24px] border border-black/10 bg-white/95 backdrop-blur-xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.14)]"
            >
              <nav className="flex flex-col gap-1.5">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={item.onClick}
                    className={`rounded-2xl px-4 py-3 text-base font-bold transition ${
                      item.active
                        ? "bg-black text-white"
                        : "text-black hover:bg-[#FAF8F3]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-black/10 pt-4">
                <button
                  type="button"
                  onClick={handleBookMeeting}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF0E0E] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white cursor-pointer"
                >
                  <span>{copy.nav.bookMeeting}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <Link
                  href="/creators-info"
                  className="inline-flex items-center justify-center rounded-full border border-black/20 bg-[#FAF8F3] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-black"
                >
                  {copy.nav.becomeCreator}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
