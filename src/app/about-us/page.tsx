"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Eye, Target } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy, heroReels } from "@/data/content";
import { WavyRibbon } from "@/components/WavyRibbon";
import { FeedbackSection } from "@/components/sections/FeedbackSection";

export default function AboutUsPage() {
  const { locale, isRtl } = useLanguage();
  const isAr = locale === "ar";
  const copy = getCopy(locale);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const teamMembers = [
    {
      name: isAr ? "زينة عرفة" : "ZEINA ARAFA",
      role: isAr ? "صانعة محتوى مميزة" : "Featured UGC Creator",
      image: "/images/ig/ig-03.jpg",
      bio: isAr
        ? "مبدعة في فيديوهات التجميل والأطعمة والـ Unboxing بأسلوب عفوي يرفع التفاعل والمبيعات."
        : "Crafts high-converting beauty, food, and unboxing reels with warm, scroll-stopping camera presence.",
      cardBg: "bg-[#FAF8F3] text-black border border-black/15",
      pillBg: "bg-[#FF0E0E] text-white",
    },
    {
      name: isAr ? "علي فاروق" : "ALY FAROUK",
      role: isAr ? "صانع محتوى أزياء ولايف ستايل" : "Fashion & Lifestyle Creator",
      image: "/images/ig/ig-08.jpg",
      bio: isAr
        ? "يقدم فيديوهات أزياء ومطاعم وتجارب ميدانية بحيوية عالية تناسب إعلانات تيك توك وريلز."
        : "Leads streetwear, F&B, and outdoor lifestyle reels built natively for TikTok and Instagram Reels.",
      cardBg: "bg-[#0A0A0A] text-white border border-white/15",
      pillBg: "bg-[#FAF8F3] text-black",
    },
    {
      name: isAr ? "أحمد ممدوح" : "AHMED MAMDOUH",
      role: isAr ? "صانع محتوى تجارب ومطاعم" : "Food & Viral Hook Creator",
      image: "/images/ig/ig-05.jpg",
      bio: isAr
        ? "متخصص في الخطافات السريعة وتجارب المطاعم والمنتجات التي تخطف الانتباه من أول ثانية."
        : "Specializes in punchy visual hooks, F&B taste tests, and authentic on-location product stories.",
      cardBg: "bg-[#FF0E0E] text-white border border-black/10",
      pillBg: "bg-black text-white",
    },
  ];

  return (
    <div className="bg-[#FAF8F3]">
      {/* Slide 4: Asymmetric 3-Photo Overlapping Collage over Giant "ABOUT POST & TOAST" */}
      <section className="relative pt-12 sm:pt-16 pb-16 overflow-hidden">
        <div className="site-container relative">
          {/* Top 3-Column Photo Collage + Micro-Tagline */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="hidden md:block md:col-span-3 pt-10">
              <div className="aspect-square overflow-hidden rounded-[10px] border border-black/10 shadow-md">
                <img
                  src={heroReels[1].image}
                  alt="UGC Studio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="md:col-span-5"
            >
              <div className="aspect-[4/4.8] overflow-hidden rounded-[12px] border border-black/15 shadow-2xl bg-black">
                <img
                  src="/images/ig/ig-07.jpg"
                  alt="Post & Toast UGC Creators"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </motion.div>

            <div className="md:col-span-4 flex flex-col justify-between gap-8 md:ps-4">
              <div className="space-y-4">
                <p className="text-sm sm:text-base font-semibold leading-snug text-black/80 max-w-[24ch]">
                  {isAr
                    ? "إبداع بجرأة، وتصميم بنتائج حقيقية لعلامتك."
                    : "Creativity with Edge, UGC with Real Results."}
                </p>
                <Link
                  href="/#packages"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#FF0E0E] px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-black"
                >
                  <span>{isAr ? "اعمل معنا" : "Work With Us"}</span>
                  <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </div>

              <div className="hidden md:block w-40 aspect-square overflow-hidden rounded-[10px] border border-black/10 shadow-md">
                <img
                  src={heroReels[5].image}
                  alt="Creative Direction"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Giant Display Letters Slicing Behind the Bottom of the Center Portrait (Slide 4 Signature) */}
          <h1
            className="giant-backdrop-word relative z-0 -mt-10 sm:-mt-16 lg:-mt-24 text-center text-[#141414] text-[clamp(2.6rem,9.8vw,9rem)] leading-[0.88]"
          >
            {isAr ? "عن بوست آند توست" : "ABOUT POST & TOAST"}
          </h1>
        </div>
      </section>

      {/* Slide 4: Rounded Vivid #FF0E0E Giant Statement Card */}
      <section className="pb-0">
        <div className="site-container">
          <div className="rounded-[32px] bg-[#FF0E0E] text-white px-6 sm:px-12 lg:px-20 py-16 sm:py-20 text-center shadow-[0_24px_60px_rgba(255,14,14,0.2)]">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-white/80">
            {isAr ? "ماذا نفعل" : "WHAT WE DO"}
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl display-heading text-3xl sm:text-5xl lg:text-[3.85rem] text-white leading-[1.06]">
            {isAr
              ? "نصنع حضور علامتك لتعيش في ذهن جمهورك يومياً"
              : "Curating Your Brand So You Live Rent-Free in Your Audience's Feed"}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-white/90">
            {copy.aboutPage.heroDesc}
          </p>
            <div className="mt-8">
              <Link
                href="/#packages"
                className="inline-flex items-center gap-2 rounded-full bg-black px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#FAF8F3] hover:text-black"
              >
                <span>{copy.aboutPage.reachOutCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 4: Wavy "Meet the Team" Ribbon */}
      <div className="-mt-4">
        <WavyRibbon
          text="Meet the Team  ★  Post & Toast Studio  ★  Meet the Team"
          bgColor="#0A0A0A"
          textColor="#FAF8F3"
          topBgColor="#FAF8F3"
          bottomBgColor="#FAF8F3"
        />
      </div>

      {/* Slide 4: Rounded Editorial Team Cards with Vibrant Role Pills */}
      <section className="section-space bg-[#FAF8F3]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className={`overflow-hidden rounded-[26px] shadow-sm transition-transform duration-300 hover:-translate-y-1 ${member.cardBg}`}
              >
                <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-black">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Floating Top Role Pill inside Photo (Slide 4 Signature) */}
                  <span
                    className={`absolute top-4 inset-x-4 mx-auto w-fit rounded-full px-4 py-1 text-[11px] font-extrabold tracking-wide shadow-md ${member.pillBg}`}
                  >
                    {member.role}
                  </span>
                </div>
                <div className="p-6 sm:p-7 space-y-2">
                  <h3 className="display-heading text-2xl">{member.name}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-80">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Split */}
      <section className="section-space bg-[#0A0A0A] text-white border-y border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-[24px] border border-white/15 bg-[#141414] p-9 sm:p-11 space-y-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF0E0E] text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="display-heading text-3xl sm:text-4xl text-[#FAF8F3]">
                {copy.aboutPage.visionTitle}
              </h3>
              <p className="text-base leading-relaxed text-white/75">
                {copy.aboutPage.visionDesc}
              </p>
            </div>

            <div className="rounded-[24px] bg-[#FF0E0E] text-white p-9 sm:p-11 space-y-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="display-heading text-3xl sm:text-4xl text-white">
                {copy.aboutPage.missionTitle}
              </h3>
              <p className="text-base leading-relaxed text-white/90">
                {copy.aboutPage.missionDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeedbackSection />
    </div>
  );
}
