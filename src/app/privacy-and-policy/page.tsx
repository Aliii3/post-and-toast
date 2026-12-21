"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { brandConfig } from "@/config/brand";

export default function PrivacyPolicyPage() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <>
      <section className="hero-pattern-bg border-b border-black/10 py-16 lg:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="display-heading text-4xl sm:text-5xl text-white">
            {isAr ? "سياسة الخصوصية" : "Privacy & Policy"}
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 space-y-8 text-black/80 leading-relaxed">
          {isAr ? (
            <>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">1. المعلومات التي نجمعها</h2>
                <p>
                  في بوست آند توست نجمع فقط البيانات التي تقدمها طوعاً عند حجز باقة أو التقدم كصانع محتوى أو التواصل معنا، بما في ذلك الاسم والبريد الإلكتروني ورقم الهاتف وروابط الحسابات العامة.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">2. كيفية استخدام البيانات</h2>
                <p>
                  نستخدم بياناتك حصرياً لتنسيق حملات UGC، وترشيح صناع المحتوى للعلامات التجارية، والتواصل معك حول طلبك. لا نبيع بياناتك لأي طرف ثالث مطلقاً.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">3. حقوقك والتواصل معنا</h2>
                <p>
                  يمكنك طلب تعديل أو حذف بياناتك الشخصية في أي وقت عبر مراسلتنا على{" "}
                  <a href={`mailto:${brandConfig.email}`} className="font-bold text-black underline">
                    {brandConfig.email}
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">1. Information We Collect</h2>
                <p>
                  At Post &amp; Toast, we only collect information you voluntarily provide when submitting a campaign inquiry, selecting a package, or applying as a UGC creator—including your name, email, phone number, and public portfolio links.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">2. How We Use Your Data</h2>
                <p>
                  Your information is used strictly to manage creative production, match vetted creators with brand briefs, and communicate updates regarding your project. We never sell or rent your personal data to third parties.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">3. Data Rights &amp; Contact</h2>
                <p>
                  You may request access, correction, or deletion of your personal data at any time by contacting{" "}
                  <a href={`mailto:${brandConfig.email}`} className="font-bold text-black underline">
                    {brandConfig.email}
                  </a>
                  .
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
