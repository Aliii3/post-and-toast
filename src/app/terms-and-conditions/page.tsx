"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { brandConfig } from "@/config/brand";

export default function TermsPage() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <>
      <section className="hero-pattern-bg border-b border-black/10 py-16 lg:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="display-heading text-4xl sm:text-5xl text-white">
            {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 space-y-8 text-black/80 leading-relaxed">
          {isAr ? (
            <>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">1. نطاق الخدمات</h2>
                <p>
                  تقدم بوست آند توست خدمات إنتاج محتوى UGC المخصص للإعلانات الرقمية، بما يشمل كتابة النصوص، واختيار صناع المحتوى، والتصوير والمونتاج وفقاً للباقة المتفق عليها.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">2. التعديلات والتسليم</h2>
                <p>
                  تتضمن كل باقة حتى جولتين من التعديلات على المونتاج لضمان توافق المحتوى مع الموجز الإبداعي المعتمد. تبدأ مدة التنفيذ بعد اعتماد الموجز واستلام المنتجات.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">3. حقوق الاستخدام</h2>
                <p>
                  بمجرد سداد قيمة الباقة بالكامل، يحصل العميل على حقوق استخدام الفيديوهات المسلمة في الإعلانات الممولة والحسابات الرقمية للعلامة التجارية. للاستفسارات القانونية راسلنا عبر{" "}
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
                <h2 className="text-xl font-extrabold text-black">1. Scope of Services</h2>
                <p>
                  Post &amp; Toast provides end-to-end User-Generated Content production including scripting, creator casting, filming, and post-production editing in accordance with your selected package.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">2. Revisions &amp; Turnaround</h2>
                <p>
                  Each package includes up to two rounds of editing revisions aligned with the approved creative brief. Standard delivery timelines begin once the brief is finalized and any required products arrive with assigned creators.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-black">3. Usage Rights</h2>
                <p>
                  Upon full settlement, clients receive commercial usage rights to run delivered UGC assets across organic and paid social media channels. For licensing questions, reach out to{" "}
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
