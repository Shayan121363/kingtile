"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { THEMES, ThemeId, getTileStyle } from "@/lib/game-utils";

const PREVIEW_NUMBERS = [2, 8, 32, 64];

export function Themes() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>("pastel-gummy");
  const activeDef = THEMES.find((t) => t.id === selectedTheme) ?? THEMES[0];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFBF4] to-[#F3F8FF]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            <Palette className="w-4 h-4" />7 Distinct Visual Styles
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Themes &amp; Customization
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Click any theme below to preview its live tile palette and board atmosphere.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
          {/* Theme Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-3.5 min-w-0">
            {THEMES.map((t) => {
              const active = t.id === selectedTheme;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTheme(t.id)}
                  className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-3.5 last:sm:col-span-2 ${
                    active
                      ? "border-purple-500 bg-white shadow-lg shadow-purple-500/10"
                      : "border-slate-200/80 bg-white/80 hover:border-purple-300"
                  }`}
                >
                  {/* Mini 2x2 swatch */}
                  <div
                    className={`grid grid-cols-2 gap-1 p-1.5 rounded-xl shrink-0 border ${t.boardBg}`}
                  >
                    {PREVIEW_NUMBERS.map((num) => {
                      const st = getTileStyle(num, t.id);
                      return (
                        <div
                          key={num}
                          className={`w-6 h-6 rounded-md flex items-center justify-center font-display font-bold text-[10px] ${st.bg} ${st.text}`}
                        >
                          {num}
                        </div>
                      );
                    })}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-base text-[#131A2E] truncate">
                        {t.name}
                      </span>
                      {active && (
                        <span className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{t.subtitle}</p>
                    <span className="inline-block mt-1 text-[11px] font-bold text-amber-600">
                      {t.unlockLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Large Preview */}
          <motion.div
            key={activeDef.id}
            initial={{ opacity: 0.7, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className={`w-full max-w-md mx-auto lg:max-w-none rounded-[2rem] p-5 sm:p-8 border-2 shadow-xl ${activeDef.boardBg}`}
          >
            <div className="flex items-start sm:items-center justify-between gap-3 mb-5">
              <div className="min-w-0">
                <div
                  className={`text-xs font-bold uppercase tracking-wider ${
                    activeDef.isDark ? "text-emerald-300" : "text-purple-600"
                  }`}
                >
                  Live Theme Preview
                </div>
                <h3
                  className={`text-xl sm:text-2xl font-display font-bold truncate ${
                    activeDef.isDark ? "text-white" : "text-[#131A2E]"
                  }`}
                >
                  {activeDef.name}
                </h3>
              </div>
              <span className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">
                {activeDef.unlockLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {PREVIEW_NUMBERS.map((num) => {
                const st = getTileStyle(num, activeDef.id);
                return (
                  <motion.div
                    key={num}
                    whileHover={{ scale: 1.05 }}
                    className={`relative aspect-square rounded-2xl flex items-center justify-center font-display font-bold text-3xl sm:text-4xl ${st.bg} ${st.text} ${st.shadow}`}
                  >
                    <span
                      className={`pointer-events-none absolute top-2 left-2.5 w-6 h-2 rounded-full ${st.highlight}`}
                    />
                    {num}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
