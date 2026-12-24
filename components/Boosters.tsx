"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Hammer, Lightbulb, Undo2, Zap } from "lucide-react";

const BOOSTERS = [
  {
    name: "Undo",
    desc: "Reverse your last move — even after a Quick Merge.",
    badge: "3 Free / Level",
    icon: Undo2,
    bg: "bg-[#F2647A]",
    shadow: "shadow-[0_6px_0_#C43B51]",
  },
  {
    name: "Quick Merge",
    desc: "Merge matching pairs across the board with one tap.",
    badge: "3 Free / Level",
    icon: Zap,
    bg: "bg-[#F59E0B]",
    shadow: "shadow-[0_6px_0_#B45309]",
  },
  {
    name: "Hammer",
    desc: "Destroy any single tile blocking your winning path.",
    badge: "60 Coins",
    icon: Hammer,
    bg: "bg-[#8B5CF6]",
    shadow: "shadow-[0_6px_0_#5B21B6]",
  },
  {
    name: "Hint",
    desc: "Get instant guidance when you're stuck on a tough board.",
    badge: "3 Free / Level",
    icon: Lightbulb,
    bg: "bg-[#3B82F6]",
    shadow: "shadow-[0_6px_0_#1D4ED8]",
  },
  {
    name: "Blast",
    desc: "Fill the blast gauge through merges and combos, then unleash a powerful board burst.",
    badge: "Charges 0/12",
    icon: Flame,
    bg: "bg-gradient-to-br from-orange-500 to-rose-500",
    shadow: "shadow-[0_6px_0_#BE123C]",
  },
];

export function Boosters() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F4F0FF] to-[#FFFBF4]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            Tactical Power-Ups
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Powerful Boosters
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Turn tight boards into high-scoring combos with five game-changing tools.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-5">
          {BOOSTERS.map((b, idx) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-5 xl:p-6 border border-slate-100 shadow-[0_12px_32px_rgba(19,26,46,0.06)] flex flex-col items-center text-center last:sm:col-span-2 last:sm:max-w-md last:sm:mx-auto last:sm:w-full last:lg:col-span-1 last:lg:max-w-none"
              >
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className={`w-16 h-16 rounded-2xl ${b.bg} ${b.shadow} text-white flex items-center justify-center mb-5`}
                >
                  <Icon className="w-8 h-8" />
                </motion.div>

                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold mb-2">
                  {b.badge}
                </span>
                <h3 className="text-xl font-display font-bold text-[#131A2E] mb-2">
                  {b.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
