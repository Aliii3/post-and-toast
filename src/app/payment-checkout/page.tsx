"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, AlertCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy, packagesData } from "@/data/content";

function CheckoutContent() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const cf = copy.checkoutForm;
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialPkgId = searchParams.get("pkg") || "eg-growth";
  const [selectedPkgId, setSelectedPkgId] = useState(
    packagesData.some((p) => p.id === initialPkgId) ? initialPkgId : "eg-growth"
  );

  const selectedPkg =
    packagesData.find((p) => p.id === selectedPkgId) ?? packagesData[1];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    website: "",
    email: "",
    notes: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name.trim() || !form.phone.trim() || !form.email.includes("@")) {
      setError(
        locale === "ar"
          ? "يرجى إدخال الاسم ورقم الهاتف والبريد الإلكتروني بشكل صحيح."
          : "Please fill in your name, phone number, and a valid business email."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, packageId: selectedPkg.id }),
      });
      if (!res.ok) throw new Error("Failed");
      router.push(`/payment-status?pkg=${selectedPkg.id}`);
    } catch {
      setError(
        locale === "ar"
          ? "حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى."
          : "Unable to process your request right now. Please try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <section className="section-space bg-[#FAFAFA]">
      <div className="site-container">
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Business Data Form */}
          <div className="lg:col-span-7 rounded-[24px] border border-black/15 bg-white p-7 sm:p-10 shadow-sm">
            <div className="space-y-2 border-b border-black/10 pb-6">
              <h1 className="display-heading text-3xl sm:text-4xl text-black">
                {cf.heading}
              </h1>
              <p className="text-sm sm:text-base text-black/70">{cf.subtitle}</p>
            </div>

            {error && (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {cf.name} *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3.5 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                    {cf.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-black/20 px-4 py-3.5 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                    {cf.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-black/20 px-4 py-3.5 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {cf.website}
                </label>
                <input
                  type="text"
                  placeholder="https://yourbrand.com"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3.5 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {cf.notes}
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#FF0E0E] py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-black disabled:opacity-60 cursor-pointer"
              >
                {submitting ? cf.submitting : cf.submit}
              </button>

              <p className="flex items-center justify-center gap-2 text-xs text-black/55">
                <ShieldCheck className="h-4 w-4 text-[#FF0E0E]" />
                <span>
                  {locale === "ar"
                    ? "لا يتم خصم أي مبلغ قبل اعتماد الموجز الإبداعي معك."
                    : "No charge until our strategist finalizes your brief with you."}
                </span>
              </p>
            </form>
          </div>

          {/* Selected Package Summary Sidebar */}
          <div className="lg:col-span-5 rounded-[24px] bg-black text-white p-7 sm:p-9 space-y-6 border border-white/10 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF0E0E]">
                {cf.selectedPackage}
              </span>
              <Link
                href="/#packages"
                className="text-xs font-semibold text-white/70 underline hover:text-[#FF0E0E]"
              >
                {cf.changePackage}
              </Link>
            </div>

            <select
              value={selectedPkgId}
              onChange={(e) => setSelectedPkgId(e.target.value)}
              aria-label={cf.selectedPackage}
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base sm:text-sm font-bold text-white focus:border-[#FF0E0E] focus:outline-none"
            >
              {packagesData.map((p) => (
                <option key={p.id} value={p.id} className="bg-black text-white">
                  {p.title[locale]} ({p.countryCode}) — {p.price} {p.currency}
                </option>
              ))}
            </select>

            <div className="border-y border-white/10 py-6 space-y-2">
              <h2 className="display-heading text-3xl text-[#FF0E0E]">
                {selectedPkg.title[locale]}
              </h2>
              <p className="text-sm text-white/75">{selectedPkg.description[locale]}</p>
              <div className="pt-2 flex items-baseline gap-2" dir="ltr">
                <span className="font-display text-4xl font-semibold text-white">
                  {selectedPkg.price}
                </span>
                <span className="text-sm font-bold text-[#FF0E0E]">
                  {selectedPkg.currency}
                </span>
              </div>
            </div>

            <ul className="space-y-3">
              {selectedPkg.features[locale].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF0E0E] text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PaymentCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-sm font-bold">
          Loading...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
