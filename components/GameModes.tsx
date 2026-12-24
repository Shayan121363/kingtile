"use client";

import React from "react";
import { motion } from "framer-motion";

const DIFFICULTY_CARDS = [
  {
    name: "Easy",
    gridLabel: "3×3",
    size: 3,
    color: "from-emerald-400 to-green-500",
    badgeBg: "bg-emerald-100 text-emerald-800",
    bullets: [
      "Small board",
      "Calm spawns",
      "Ideal for beginners",
    ],
  },
  {
    name: "Medium",
    gridLabel: "4×4",
    size: 4,
    color: "from-amber-400 to-orange-500",
    badgeBg: "bg-amber-100 text-amber-800",
    bullets: [
      "Standard progression",
      "Balanced challenge",
      "More opportunities for strategic merges",
    ],
  },
  {
    name: "Hard",
    gridLabel: "5×5",
    size: 5,
    color: "from-rose-400 to-pink-600",
    badgeBg: "bg-rose-100 text-rose-800",
    bullets: [
      "25% double spawns",
      "Larger board",
      "Deeper merge combinations",
    ],
  },
];

export function GameModes() {
  return (
    <section
      id="game-modes"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFBF4] to-[#F4F0FF]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            36 Handcrafted Levels
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Game Modes &amp; Challenges
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Choose your board size and master every level at your own pace.
          </p>
        </div>

        {/* 3 Difficulty Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {DIFFICULTY_CARDS.map((card, idx) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-purple-100 shadow-[0_12px_36px_rgba(19,26,46,0.06)] flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="min-w-0">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase ${card.badgeBg} mb-2`}
                  >
                    {card.gridLabel} Board
                  </span>
                  <h3 className="text-2xl font-display font-bold text-[#131A2E]">
                    {card.name}
                  </h3>
                </div>

                {/* Mini Grid Preview */}
                <div
                  className="grid gap-1 p-2 rounded-xl bg-slate-100 shrink-0"
                  style={{
                    gridTemplateColumns: `repeat(${card.size}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: card.size * card.size }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-2.5 h-2.5 rounded-sm ${
                        i % 3 === 0
                          ? `bg-gradient-to-br ${card.color}`
                          : "bg-white"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-slate-600 mb-6 flex-1">
                {card.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 mt-2 bg-gradient-to-r ${card.color}`}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#play-demo"
                className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#131A2E] font-display font-bold text-sm transition-colors"
              >
                Try {card.gridLabel} in Demo →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
