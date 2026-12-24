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
    src: "/screenshots/home-screen.png",
    headline: "Merge Tiles. Build Your Kingdom.",
    pill: "3 Boards • 36 Levels • Offline",
    gradient: "from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]",
  },
  {
    src: "/screenshots/gameplay-board.png",
    headline: "Drag, Match & Charge Blast",
    pill: "Smooth swipe & merge gameplay",
    gradient: "from-[#10B981] via-[#059669] to-[#047857]",
  },
  {
    src: "/screenshots/level-map.png",
    headline: "Conquer Every Challenge",
    pill: "Time Attack, Cascade & Ice levels",
    gradient: "from-[#F59E0B] via-[#EA580C] to-[#C2410C]",
  },
  {
    src: "/screenshots/gameplay-level7.png",
    headline: "Deep 5×5 Master Boards",
    pill: "Quick Merge & 1024+ combos",
    gradient: "from-[#3B82F6] via-[#2563EB] to-[#1D4ED8]",
  },
  {
    src: "/screenshots/rescue-adventure.png",
    headline: "Rescue Cute Companions",
    pill: "Save Kitten, Puppy, Fox & Dragon",
    gradient: "from-[#0EA5E9] via-[#0284C7] to-[#0369A1]",
  },
  {
    src: "/screenshots/themes.png",
    headline: "7 Unique Visual Themes",
    pill: "Pastel Gummy, Crystal, Dragon & more",
    gradient: "from-[#EC4899] via-[#DB2777] to-[#9D174D]",
  },
  {
    src: "/screenshots/shop.png",
    headline: "Unlock Boosters & Skins",
    pill: "Hammers, Jade & Ember Dragon",
    gradient: "from-[#F43F5E] via-[#E11D48] to-[#9F1239]",
  },
  {
    src: "/screenshots/level-complete.png",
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
    const el = trackRef.current;
    const observer =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateScrollButtons())
        : null;
    if (el && observer) observer.observe(el);
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || "20") || 20;
    const step = (firstCard ? firstCard.offsetWidth + gap : 280) * direction;
    el.scrollBy({ left: step, behavior: "smooth" });
  };

  return (
    <section
      id="screenshots"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFBF4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            In-Game Visuals
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Game Screenshots
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Explore every unique screen of Kingtile — tap any card to inspect it full-size.
          </p>
        </div>

        {/* Horizontal Carousel Container */}
        <div>
          <div className="relative rounded-[2rem] sm:rounded-[2.25rem] bg-white/75 border border-amber-100/90 shadow-[0_16px_44px_-12px_rgba(19,26,46,0.08)] overflow-hidden">
            {/* Soft Edge Fades */}
            <div
              aria-hidden="true"
              className={`pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-14 z-10 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/75 to-transparent transition-opacity duration-300 ${
                canScrollLeft ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-14 z-10 bg-gradient-to-l from-[#FFFDF9] via-[#FFFDF9]/75 to-transparent transition-opacity duration-300 ${
                canScrollRight ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Left Arrow */}
            <button
              type="button"
              aria-label="Scroll screenshots left"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              className={`hidden sm:flex items-center justify-center absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/95 backdrop-blur-md text-[#131A2E] shadow-[0_8px_20px_-4px_rgba(19,26,46,0.18)] border border-amber-100/90 transition-all cursor-pointer ${
                canScrollLeft
                  ? "opacity-100 hover:scale-105 hover:bg-white"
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
              className={`hidden sm:flex items-center justify-center absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/95 backdrop-blur-md text-[#131A2E] shadow-[0_8px_20px_-4px_rgba(19,26,46,0.18)] border border-amber-100/90 transition-all cursor-pointer ${
                canScrollRight
                  ? "opacity-100 hover:scale-105 hover:bg-white"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Scrollable Track (unique cards, no repeating) */}
            <div
              ref={trackRef}
              onScroll={updateScrollButtons}
              className="flex items-stretch gap-4 sm:gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory pt-5 pb-9 sm:pt-6 sm:pb-10 px-4 sm:px-7 scroll-px-4 sm:scroll-px-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {SCREENSHOTS.map((shot, idx) => (
                <motion.button
                  key={shot.src}
                  type="button"
                  whileHover={{ y: -6 }}
                  onClick={() => setLightboxIdx(idx)}
                  className={`snap-center sm:snap-start shrink-0 w-[248px] sm:w-[264px] lg:w-[276px] rounded-[1.75rem] bg-gradient-to-b ${shot.gradient} pt-5 sm:pt-6 px-3.5 sm:px-4 pb-0 flex flex-col items-center text-center shadow-[0_10px_24px_-6px_rgba(19,26,46,0.18),0_4px_10px_-2px_rgba(19,26,46,0.08)] hover:shadow-[0_18px_32px_-8px_rgba(19,26,46,0.24),0_6px_14px_-4px_rgba(19,26,46,0.10)] ring-1 ring-inset ring-white/20 overflow-hidden cursor-pointer group transition-shadow duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-400`}
                >
                  {/* Top Promo Headline + Pill */}
                  <h3 className="font-display font-bold text-lg sm:text-xl leading-snug text-white mb-2.5 px-1 min-h-[3.25rem] sm:min-h-[3.5rem] flex items-center justify-center">
                    {shot.headline}
                  </h3>
                  <span className="inline-block px-2.5 sm:px-3 py-1 rounded-full bg-white text-[#131A2E] text-[11px] leading-tight font-bold shadow-sm mb-4 max-w-full truncate">
                    {shot.pill}
                  </span>

                  {/* Mobile Mockup with Built-in Phone Frame */}
                  <div className="mt-auto w-[88%] pt-1 flex items-end justify-center">
                    <img
                      src={shot.src}
                      alt={`Kingtile — ${shot.headline}`}
                      width={1280}
                      height={2400}
                      loading="lazy"
                      className="w-full h-auto aspect-[8/15] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)] group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Mobile Scroll Controls */}
          <div className="flex sm:hidden items-center justify-center gap-4 mt-4">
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
            className="fixed inset-0 z-50 bg-[#0D1221]/90 backdrop-blur-md flex items-center justify-center p-4 sm:px-16"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full max-h-[92vh] flex flex-col items-center"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIdx(null)}
                className="self-end mb-2.5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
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
                  className="absolute left-2 sm:-left-14 z-10 w-11 h-11 rounded-full bg-black/55 hover:bg-black/75 border border-white/25 text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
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
                  className="max-h-[68vh] sm:max-h-[74vh] max-w-full w-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)]"
                />

                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % SCREENSHOTS.length)
                  }
                  className="absolute right-2 sm:-right-14 z-10 w-11 h-11 rounded-full bg-black/55 hover:bg-black/75 border border-white/25 text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-4 min-h-[3.5rem] text-center text-white px-2">
                <h4 className="font-display font-bold text-lg leading-snug">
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
