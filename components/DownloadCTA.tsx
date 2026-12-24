"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, WifiOff } from "lucide-react";
import { GOOGLE_PLAY_URL } from "@/lib/game-utils";

export function DownloadCTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFBF4] to-[#F4EEFF]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#1B1336] via-[#2B174D] to-[#4C1330] text-white p-6 sm:p-10 lg:p-14 shadow-[0_28px_80px_rgba(19,26,46,0.22)]"
        >
          {/* Ambient decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-purple-500/20 blur-3xl transform-gpu"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl transform-gpu"
          />
          <div className="relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5">
                <WifiOff className="w-3.5 h-3.5 shrink-0" />
                Plays 100% Offline • Free on Android
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                Ready to Become the King of Tiles?
              </h2>

              <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
                Start merging, discover new challenges, rescue adorable characters,
                and build your highest tile.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-gradient-to-r from-[#39C16C] to-[#2BB05D] hover:brightness-105 text-white font-display font-bold text-base sm:text-lg shadow-[0_6px_0_#1E8444] active:translate-y-0.5 transition-all"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  Download on Google Play
                </a>

                <div className="flex items-center gap-3 bg-white/10 px-4 py-2.5 rounded-2xl border border-white/10">
                  <img
                    src="/icons/icon-512.png"
                    alt="Kingtile official app icon"
                    width={42}
                    height={42}
                    className="w-10 h-10 rounded-xl"
                  />
                  <div className="text-left leading-tight">
                    <div className="font-display font-bold text-sm">Kingtile</div>
                    <div className="text-xs text-slate-300">Merge Number Puzzle</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Feature Graphic */}
            <div className="flex justify-center">
              <img
                src="/images/feature-graphic.png"
                alt="Kingtile: Merge Number Puzzle — Slide, Merge, Be King"
                width={1024}
                height={500}
                loading="lazy"
                className="w-full max-w-lg h-auto rounded-3xl shadow-2xl border-2 border-white/15"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
