"use client";

import React from "react";
import { motion } from "framer-motion";
import { Crown, Download, Grid3X3, Layers, Play, WifiOff } from "lucide-react";
import { GOOGLE_PLAY_URL } from "@/lib/game-utils";

const HERO_BOARD_TILES: (number | null)[] = [
  null, 4, 8, null,
  2, 16, 32, 4,
  null, 8, 64, 16,
  2, null, 4, 128,
];

const TILE_COLORS: Record<number, string> = {
  2: "bg-[#4FAEEB] shadow-[0_4px_0_#2F84BD] text-white",
  4: "bg-[#3BB9F2] shadow-[0_4px_0_#218EC2] text-white",
  8: "bg-[#46C775] shadow-[0_4px_0_#279851] text-white",
  16: "bg-[#F5BD38] shadow-[0_4px_0_#C78D14] text-white",
  32: "bg-[#F2647A] shadow-[0_4px_0_#C43B51] text-white",
  64: "bg-[#9B72F2] shadow-[0_4px_0_#6F45CA] text-white",
  128: "bg-[#35C46F] shadow-[0_4px_0_#1E8E4B] text-white",
};

export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-20 relative isolate overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFBF4] via-[#FFF6EA] to-[#EFFAF4]"
    >
      {/* Subtle decorative background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-purple-200/35 blur-3xl transform-gpu" />
      <div className="pointer-events-none absolute top-20 -right-20 w-96 h-96 rounded-full bg-amber-200/35 blur-3xl transform-gpu" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs sm:text-sm font-bold mb-6 shadow-sm">
            <Crown className="w-4 h-4 text-amber-500 fill-amber-400" />
            Your Next Favorite Puzzle Game
          </div>

          <h1 className="text-[2.125rem] sm:text-5xl lg:text-6xl font-bold text-[#131A2E] leading-[1.08] tracking-tight">
            Merge Tiles.{" "}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F59E0B] bg-clip-text text-transparent">
              Build Your Kingdom.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Challenge your mind, discover powerful combinations, and climb your
            way to the highest tile in Kingtile.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="#play-demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-[#39C16C] to-[#2BB05D] hover:brightness-105 text-white font-display font-bold text-base sm:text-lg shadow-[0_6px_0_#1E8444] active:translate-y-0.5 transition-all"
            >
              <Play className="w-5 h-5 fill-white" />
              Play Free Demo
            </a>

            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#131A2E] hover:bg-[#1E2947] text-white font-display font-bold text-base sm:text-lg shadow-[0_6px_0_#090D18] active:translate-y-0.5 transition-all"
            >
              <Download className="w-5 h-5" />
              Download on Google Play
            </a>
          </div>

          {/* Feature Indicators */}
          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-slate-200/80 shadow-sm text-xs sm:text-sm font-bold text-[#131A2E]">
              <Layers className="w-4 h-4 text-purple-600" />
              36 Levels
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-slate-200/80 shadow-sm text-xs sm:text-sm font-bold text-[#131A2E]">
              <Grid3X3 className="w-4 h-4 text-amber-500" />
              3 Board Difficulties
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-slate-200/80 shadow-sm text-xs sm:text-sm font-bold text-[#131A2E]">
              <WifiOff className="w-4 h-4 text-emerald-600" />
              Play Offline
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive-looking Board Showcase + Floating Tiles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex items-center justify-center py-4 sm:py-8"
        >
          <div className="relative w-full max-w-[440px] sm:px-8 py-4 sm:py-6 flex items-center justify-center">
            {/* Ambient radial glow behind showcase board */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-purple-200/45 via-amber-100/45 to-emerald-200/45 blur-2xl transform-gpu"
            />
            {/* Floating Pastel Tiles */}
            <motion.div
              animate={{ y: [-8, 8, -8], rotate: [-6, -2, -6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none hidden sm:flex absolute -top-2 -left-1 xl:-left-4 z-0 w-12 h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-2xl bg-[#3BB9F2] shadow-[0_6px_0_#218EC2] items-center justify-center font-display font-bold text-xl xl:text-2xl text-white"
            >
              <span className="absolute top-1.5 left-2 w-3.5 xl:w-4 h-1.5 rounded-full bg-white/40" />
              4
            </motion.div>

            <motion.div
              animate={{ y: [8, -8, 8], rotate: [8, 4, 8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none hidden sm:flex absolute -top-3 -right-1 xl:-right-4 z-0 w-12 h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-2xl bg-[#46C775] shadow-[0_6px_0_#279851] items-center justify-center font-display font-bold text-xl xl:text-2xl text-white"
            >
              <span className="absolute top-1.5 left-2 w-3.5 xl:w-4 h-1.5 rounded-full bg-white/40" />
              8
            </motion.div>

            <motion.div
              animate={{ y: [-6, 10, -6], rotate: [-8, -4, -8] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none hidden sm:flex absolute -bottom-2 -left-1 xl:-left-4 z-0 w-12 h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-2xl bg-[#F5BD38] shadow-[0_6px_0_#C78D14] items-center justify-center font-display font-bold text-xl xl:text-2xl text-white"
            >
              <span className="absolute top-1.5 left-2 w-3.5 xl:w-4 h-1.5 rounded-full bg-white/40" />
              16
            </motion.div>

            <motion.div
              animate={{ y: [6, -10, 6], rotate: [6, 10, 6] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none hidden sm:flex absolute -bottom-1 -right-1 xl:-right-4 z-0 w-12 h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-2xl bg-[#F2647A] shadow-[0_6px_0_#C43B51] items-center justify-center font-display font-bold text-xl xl:text-2xl text-white"
            >
              <span className="absolute top-1.5 left-2 w-3.5 xl:w-4 h-1.5 rounded-full bg-white/40" />
              32
            </motion.div>

            {/* Main Showcase Board */}
            <div className="relative z-10 w-full max-w-[380px] bg-white/95 rounded-[2rem] p-4 sm:p-5 border-2 border-[#DCEEE4] shadow-[0_24px_64px_rgba(19,26,46,0.12)]">
              {/* Brand Header inside board card */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src="/icons/icon-512.png"
                    alt="Kingtile Crowned 16 Icon"
                    width={44}
                    height={44}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl shadow shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-base text-[#131A2E] truncate">
                      KING TILE
                    </div>
                    <div className="text-[11px] font-bold text-emerald-600 truncate">
                      Medium 4×4 • Goal 128
                    </div>
                  </div>
                </div>
                <a
                  href="#play-demo"
                  className="shrink-0 whitespace-nowrap px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-display font-bold text-xs transition-colors"
                >
                  Try Live →
                </a>
              </div>

              {/* 4x4 Preview Grid */}
              <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                {HERO_BOARD_TILES.map((val, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={val ? { scale: 1.06 } : undefined}
                    className={`relative aspect-square rounded-xl sm:rounded-2xl flex items-center justify-center font-display font-bold text-xl sm:text-2xl select-none ${
                      val ? TILE_COLORS[val] : "bg-[#E7F3EC]"
                    }`}
                  >
                    {val && (
                      <>
                        <span className="pointer-events-none absolute top-1.5 left-2 w-4 h-1.5 rounded-full bg-white/40" />
                        <span>{val}</span>
                      </>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
