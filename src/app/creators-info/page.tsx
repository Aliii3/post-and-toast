"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Upload, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/data/content";

export default function CreatorsInfoPage() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const f = copy.creatorsForm;
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    location: "",
    age: "",
    gender: "",
    languages: "",
    instagram: "",
    noInstagram: false,
    tiktok: "",
    noTiktok: false,
    prevUgc: "yes",
    liveEvents: "yes",
    kids: "no",
    acceptedTerms: false,
  });
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !form.name.trim() ||
      !form.mobile.trim() ||
      !form.email.includes("@") ||
      !form.location.trim() ||
      !form.age ||
      !form.gender ||
      (!form.noInstagram && !form.instagram.trim()) ||
      (!form.noTiktok && !form.tiktok.trim()) ||
      !form.acceptedTerms
    ) {
      setError(
        locale === "ar"
          ? "يرجى إكمال جميع الحقول المطلوبة والموافقة على الشروط والأحكام."
          : "Please complete all required fields and agree to the Terms & Conditions."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/creators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, sampleFile: fileName }),
      });
      if (!res.ok) throw new Error("Submission failed");
      router.push("/request-received");
    } catch {
      setError(
        locale === "ar"
          ? "حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى."
          : "Something went wrong while submitting your application. Please try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <section className="section-space bg-[#FAFAFA]">
      <div className="site-container">
        <div className="mx-auto max-w-3xl rounded-[24px] border border-black/15 bg-white p-7 sm:p-10 lg:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          {/* Header */}
          <div className="border-b border-black/10 pb-6 space-y-2">
            <span className="inline-block rounded-full bg-[#FF0E0E] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
              {copy.nav.becomeCreator}
            </span>
            <h1 className="display-heading text-3xl sm:text-4xl text-black">
              {f.heading}
            </h1>
            <p className="text-sm sm:text-base text-black/70">{f.subtitle}</p>
          </div>

          {error && (
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-700">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.name} *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.mobile} *
                </label>
                <input
                  type="tel"
                  required
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.email} *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.location} *
                </label>
                <input
                  type="text"
                  required
                  placeholder={locale === "ar" ? "القاهرة، مصر" : "Cairo, Egypt"}
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.age} *
                </label>
                <input
                  type="number"
                  min={16}
                  max={75}
                  required
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.gender} *
                </label>
                <select
                  required
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                >
                  <option value="">—</option>
                  <option value="female">{f.female}</option>
                  <option value="male">{f.male}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.languages}
                </label>
                <input
                  type="text"
                  placeholder="English - Arabic"
                  value={form.languages}
                  onChange={(e) => setForm({ ...form, languages: e.target.value })}
                  className="w-full rounded-xl border border-black/20 px-4 py-3 text-base sm:text-sm focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#F8F9FA] p-5 space-y-5 border border-black/10">
              <p className="text-xs font-semibold text-black/65">{f.publicNote}</p>

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.instagram} {!form.noInstagram && "*"}
                </label>
                <input
                  type="url"
                  disabled={form.noInstagram}
                  placeholder="https://instagram.com/username"
                  value={form.instagram}
                  onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                  className="w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-base sm:text-sm disabled:opacity-45 focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
                <label className="inline-flex items-center gap-2 text-xs font-medium text-black/75 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.noInstagram}
                    onChange={(e) => setForm({ ...form, noInstagram: e.target.checked })}
                    className="h-4 w-4 accent-[#FF0E0E]"
                  />
                  <span>{f.noInstagram}</span>
                </label>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-black/75">
                  {f.tiktok} {!form.noTiktok && "*"}
                </label>
                <input
                  type="url"
                  disabled={form.noTiktok}
                  placeholder="https://tiktok.com/@username"
                  value={form.tiktok}
                  onChange={(e) => setForm({ ...form, tiktok: e.target.value })}
                  className="w-full rounded-xl border border-black/20 bg-white px-4 py-3 text-base sm:text-sm disabled:opacity-45 focus:border-[#FF0E0E] focus:outline-none focus:ring-2 focus:ring-[#FF0E0E]/20"
                />
                <label className="inline-flex items-center gap-2 text-xs font-medium text-black/75 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.noTiktok}
                    onChange={(e) => setForm({ ...form, noTiktok: e.target.checked })}
                    className="h-4 w-4 accent-[#FF0E0E]"
                  />
                  <span>{f.noTiktok}</span>
                </label>
              </div>
            </div>

            <div className="space-y-4">
              {(
                [
                  { key: "prevUgc", label: f.prevUgc },
                  { key: "liveEvents", label: f.liveEvents },
                  { key: "kids", label: f.kids },
                ] as const
              ).map(({ key, label }) => (
                <div
                  key={key}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-black/10 p-4"
                >
                  <span className="text-sm font-semibold text-black">{label}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {(["yes", "no"] as const).map((val) => {
                      const active = form[key] === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setForm({ ...form, [key]: val })}
                          className={`rounded-lg px-4 py-1.5 text-xs font-extrabold uppercase transition cursor-pointer ${
                            active
                              ? "bg-[#FF0E0E] text-white"
                              : "bg-[#F3F4F6] text-black/70 hover:bg-black/10"
                          }`}
                        >
                          {val === "yes" ? f.yes : f.no}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-black">
                {f.locationMedia}
              </label>
              <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-black/25 bg-[#FAFAFA] p-7 text-center cursor-pointer transition hover:border-[#FF0E0E] hover:bg-[#FF0E0E]/[0.03]">
                {fileName ? (
                  <>
                    <CheckCircle2 className="h-8 w-8 text-[#FF0E0E]" />
                    <span className="text-sm font-bold text-black">{fileName}</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-7 w-7 text-black/70" />
                    <span className="text-xs sm:text-sm font-medium text-black/70">
                      {f.uploadHint}
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setFileName(file ? file.name : null);
                  }}
                />
              </label>
            </div>

            <label className="flex items-center gap-2.5 text-sm font-medium text-black/80 cursor-pointer">
              <input
                type="checkbox"
                checked={form.acceptedTerms}
                onChange={(e) => setForm({ ...form, acceptedTerms: e.target.checked })}
                className="h-4 w-4 accent-[#FF0E0E]"
              />
              <span>
                {f.termsPrefix}{" "}
                <Link
                  href="/terms-and-conditions"
                  className="font-bold underline decoration-[#FF0E0E] decoration-2 underline-offset-4"
                >
                  {f.termsLink}
                </Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#FF0E0E] py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-black disabled:opacity-60 cursor-pointer"
            >
              {submitting ? f.submitting : f.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
