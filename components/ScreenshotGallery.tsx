"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ScreenshotCard {
  src: string;
  headline: string;
  pill: string;
  gradient: string;
}

const SCREENSHOTS: ScreenshotCard[] = [
  {
    src: "/screenshots/home-screen.jpg",
    headline: "Merge Tiles. Build Your Kingdom.",
    pill: "3 Boards • 36 Levels • Offline",
    gradient: "from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]",
  },
  {
    src: "/screenshots/gameplay-board.jpg",
    headline: "Drag, Match & Charge Blast",
    pill: "Smooth swipe & merge gameplay",
    gradient: "from-[#10B981] via-[#059669] to-[#047857]",
  },
  {
    src: "/screenshots/level-map.jpg",
    headline: "Conquer Every Challenge",
    pill: "Time Attack, Cascade & Ice levels",
    gradient: "from-[#F59E0B] via-[#EA580C] to-[#C2410C]",
  },
  {
    src: "/screenshots/gameplay-level7.jpg",
    headline: "Deep 5×5 Master Boards",
    pill: "Quick Merge & 1024+ combos",
    gradient: "from-[#3B82F6] via-[#2563EB] to-[#1D4ED8]",
  },
  {
    src: "/screenshots/rescue-adventure.jpg",
    headline: "Rescue Cute Companions",
    pill: "Save Kitten, Puppy, Fox & Dragon",
    gradient: "from-[#0EA5E9] via-[#0284C7] to-[#0369A1]",
  },
  {
    src: "/screenshots/themes.jpg",
    headline: "7 Unique Visual Themes",
    pill: "Pastel Gummy, Crystal, Dragon & more",
    gradient: "from-[#EC4899] via-[#DB2777] to-[#9D174D]",
  },
  {
    src: "/screenshots/shop.jpg",
    headline: "Unlock Boosters & Skins",
    pill: "Hammers, Jade & Ember Dragon",
    gradient: "from-[#F43F5E] via-[#E11D48] to-[#9F1239]",
  },
  {
    src: "/screenshots/level-complete.jpg",
    headline: "Earn Stars & Beat Par",
    pill: "Track your best runs locally",
    gradient: "from-[#14B8A6] via-[#0D9488] to-[#115E59]",
  },
];

export function ScreenshotGallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % SCREENSHOTS.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 300) * direction;
    el.scrollBy({ left: step, behavior: "smooth" });
  };

  return (
    <section
      id="screenshots"
      className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-[#FFFBF4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            In-Game Visuals
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#131A2E] tracking-tight">
            Game Screenshots
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Explore every unique screen of Kingtile — tap any card to inspect it full-size.
          </p>
        </div>

        {/* Horizontal Carousel Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            aria-label="Scroll screenshots left"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            className={`hidden sm:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#131A2E] shadow-[0_8px_24px_rgba(19,26,46,0.18)] border border-slate-100 transition-all cursor-pointer ${
              canScrollLeft
                ? "opacity-100 hover:scale-105"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            aria-label="Scroll screenshots right"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            className={`hidden sm:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-[#131A2E] shadow-[0_8px_24px_rgba(19,26,46,0.18)] border border-slate-100 transition-all cursor-pointer ${
              canScrollRight
                ? "opacity-100 hover:scale-105"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scrollable Track (unique cards, no repeating) */}
          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-4 px-1 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SCREENSHOTS.map((shot, idx) => (
              <motion.button
                key={shot.src}
                type="button"
                whileHover={{ y: -6 }}
                onClick={() => setLightboxIdx(idx)}
                className={`snap-start shrink-0 w-[235px] sm:w-[260px] rounded-[1.75rem] bg-gradient-to-b ${shot.gradient} pt-6 px-4 pb-0 flex flex-col items-center text-center shadow-[0_14px_36px_rgba(19,26,46,0.12)] overflow-hidden cursor-pointer group focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-400`}
              >
                {/* Top Promo Headline + Pill */}
                <h3 className="font-display font-bold text-xl sm:text-[22px] leading-tight text-white mb-2.5 px-1">
                  {shot.headline}
                </h3>
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[#131A2E] text-[11px] font-bold shadow-sm mb-4 max-w-full truncate">
                  {shot.pill}
                </span>

                {/* Phone Frame with Authentic Screenshot */}
                <div className="mt-auto w-[86%] rounded-t-[1.6rem] bg-[#131A2E] p-2 pb-0 shadow-2xl border-t-2 border-x-2 border-white/25 group-hover:translate-y-0.5 transition-transform">
                  <div className="w-10 h-1 rounded-full bg-slate-700 mx-auto mb-1.5" />
                  <div className="rounded-t-[1.1rem] overflow-hidden bg-white aspect-[9/17]">
                    <img
                      src={shot.src}
                      alt={`Kingtile — ${shot.headline}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Mobile Scroll Controls */}
          <div className="flex sm:hidden items-center justify-center gap-4 mt-3">
            <button
              type="button"
              aria-label="Scroll screenshots left"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              className="w-10 h-10 rounded-full bg-white text-[#131A2E] shadow border border-slate-200 flex items-center justify-center disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-slate-500">
              Swipe or tap to view
            </span>
            <button
              type="button"
              aria-label="Scroll screenshots right"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollRight}
              className="w-10 h-10 rounded-full bg-white text-[#131A2E] shadow border border-slate-200 flex items-center justify-center disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-[#0D1221]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full flex flex-col items-center"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIdx(null)}
                className="self-end mb-2 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative w-full flex items-center justify-center">
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
                    )
                  }
                  className="absolute left-1 sm:-left-14 z-10 p-2.5 rounded-full bg-black/55 hover:bg-black/75 border border-white/25 text-white shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <motion.img
                  key={SCREENSHOTS[lightboxIdx].src}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  src={SCREENSHOTS[lightboxIdx].src}
                  alt={SCREENSHOTS[lightboxIdx].headline}
                  className="max-h-[70vh] w-auto rounded-3xl shadow-2xl border-4 border-white/15"
                />

                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % SCREENSHOTS.length)
                  }
                  className="absolute right-1 sm:-right-14 z-10 p-2.5 rounded-full bg-black/55 hover:bg-black/75 border border-white/25 text-white shadow-lg cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-4 text-center text-white">
                <h4 className="font-display font-bold text-lg">
                  {SCREENSHOTS[lightboxIdx].headline}
                </h4>
                <p className="text-sm text-slate-300 mt-1">
                  {SCREENSHOTS[lightboxIdx].pill}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
