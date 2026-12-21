"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/data/content";

export function ContactSection() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact-us" className="section-space bg-[#0A0A0A] text-white scroll-mt-24 overflow-hidden">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="space-y-3">
              <h2 className="display-heading text-3xl sm:text-4xl lg:text-[3.1rem] text-[#FF0E0E]">
                {copy.contact.title}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-white/75">
                {copy.contact.subtitle}
              </p>
            </div>

            {status === "success" && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">{copy.contact.successTitle}</p>
                  <p className="text-white/85 mt-0.5">{copy.contact.successBody}</p>
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#FF0E0E]/60 bg-[#FF0E0E]/10 p-4 text-sm text-red-200">
                <AlertCircle className="h-5 w-5 shrink-0 text-[#FF0E0E]" />
                <span>{copy.contact.errorBody}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-white/70">
                    {copy.contact.name} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={copy.contact.namePlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-[#FF0E0E] focus:outline-none focus:ring-1 focus:ring-[#FF0E0E]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-white/70">
                    {copy.contact.email} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={copy.contact.emailPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-[#FF0E0E] focus:outline-none focus:ring-1 focus:ring-[#FF0E0E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-white/70">
                    {copy.contact.phone}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={copy.contact.phonePlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-[#FF0E0E] focus:outline-none focus:ring-1 focus:ring-[#FF0E0E]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-white/70">
                    {copy.contact.subject}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder={copy.contact.subjectPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-[#FF0E0E] focus:outline-none focus:ring-1 focus:ring-[#FF0E0E]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-white/70">
                  {copy.contact.message} *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={copy.contact.messagePlaceholder}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-[#FF0E0E] focus:outline-none focus:ring-1 focus:ring-[#FF0E0E] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full sm:w-auto sm:min-w-[248px] items-center justify-center gap-2.5 rounded-full bg-[#FF0E0E] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-[#dc0a0a] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{status === "loading" ? copy.contact.sending : copy.contact.submit}</span>
              </button>
            </form>
          </div>

          {/* Right Editorial Photography Split (5 cols) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[26px] border border-white/15 bg-[#121212] shadow-2xl">
              <img
                src="/images/ig/ig-01.jpg"
                alt="Post & Toast Packages & Campaign Booking"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
