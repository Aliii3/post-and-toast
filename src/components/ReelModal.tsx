"use client";

import React, { useEffect, useState } from "react";
import { X, Volume2, VolumeX, Play, Pause, Sparkles, ExternalLink } from "lucide-react";
import type { CreationItem } from "@/data/content";
import { useLanguage } from "@/context/LanguageContext";
import { getCopy } from "@/data/content";

interface ReelModalProps {
  reel: CreationItem | null;
  onClose: () => void;
}

export function ReelModal({ reel, onClose }: ReelModalProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!reel) return;
    setPlaying(true);
    setProgress(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reel, onClose]);

  useEffect(() => {
    if (!reel || !playing || reel.vimeoId) return;
    const id = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 150);
    return () => window.clearInterval(id);
  }, [reel, playing]);

  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={reel.title[locale]}
    >
      <div
        className="relative w-full max-w-[380px] aspect-[9/16] max-h-[88vh] overflow-hidden rounded-[24px] bg-black border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-[#FF0E0E]/50">
            <Sparkles className="h-3.5 w-3.5 text-[#FF0E0E]" />
            {reel.brand}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md hover:bg-[#FF0E0E] transition cursor-pointer"
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md hover:bg-white hover:text-black transition cursor-pointer"
              aria-label={copy.creations.closeModal}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Media Content */}
        {reel.vimeoId ? (
          <iframe
            src={`https://player.vimeo.com/video/${reel.vimeoId}?autoplay=1&muted=${muted ? 1 : 0}&loop=1&title=0&byline=0&portrait=0`}
            className="h-full w-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={reel.title[locale]}
          />
        ) : (
          <div
            className="relative h-full w-full cursor-pointer"
            onClick={() => setPlaying((p) => !p)}
          >
            <img
              src={reel.thumbnail}
              alt={reel.title[locale]}
              className={`h-full w-full object-cover transition-transform duration-[4000ms] ease-out ${
                playing ? "scale-105" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />

            {!playing && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF0E0E] text-white shadow-xl">
                  <Play className="h-7 w-7 fill-current ms-1" />
                </div>
              </div>
            )}

            <div className="absolute bottom-0 inset-x-0 p-5 text-white space-y-3">
              <div className="inline-block rounded-full bg-[#FF0E0E] px-3 py-1 text-xs font-extrabold text-white">
                {reel.metrics[locale]}
              </div>
              <h4 className="text-lg font-bold leading-snug">{reel.title[locale]}</h4>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPlaying((p) => !p);
                  }}
                  className="text-[#FF0E0E] hover:opacity-80 cursor-pointer"
                  aria-label={playing ? "Pause" : "Play"}
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full bg-[#FF0E0E] transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-[11px] font-mono text-white/80">{reel.duration}</span>
              </div>

              {reel.instagramUrl && (
                <a
                  href={reel.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-xs font-extrabold uppercase tracking-wider text-black transition hover:bg-[#FF0E0E] hover:text-white"
                >
                  <span>
                    {locale === "ar" ? "شاهد الفيديو على إنستغرام" : "Watch Reel on Instagram"}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
