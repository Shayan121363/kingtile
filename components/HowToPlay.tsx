"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Crown, Hand, Sparkles } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "DRAG",
    description:
      "Move any number tile onto its matching neighbor, or slide into an empty cell to open new paths.",
    icon: Hand,
    accent: "from-sky-400 to-blue-500",
    preview: (
      <div className="flex items-center justify-center gap-2">
        <div className="w-12 h-12 rounded-xl bg-[#3BB9F2] shadow-[0_4px_0_#218EC2] text-white font-display font-bold text-xl flex items-center justify-center">
          4
        </div>
        <ArrowRight className="w-5 h-5 text-sky-500 animate-pulse" />
        <div className="w-12 h-12 rounded-xl bg-[#3BB9F2] shadow-[0_4px_0_#218EC2] text-white font-display font-bold text-xl flex items-center justify-center">
          4
        </div>
      </div>
    ),
  },
  {
    step: "02",
    title: "MERGE",
    description:
      "Combine matching numbers to create bigger tiles and charge your Blast gauge with every combo.",
    icon: Sparkles,
    accent: "from-emerald-400 to-green-500",
    preview: (
      <div className="flex items-center justify-center gap-1.5 lg:gap-2">
        <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-xl bg-[#46C775] shadow-[0_4px_0_#279851] text-white font-display font-bold text-base lg:text-lg flex items-center justify-center shrink-0">
          8
        </div>
        <span className="font-display font-bold text-slate-400">+</span>
        <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-xl bg-[#46C775] shadow-[0_4px_0_#279851] text-white font-display font-bold text-base lg:text-lg flex items-center justify-center shrink-0">
          8
        </div>
        <span className="font-display font-bold text-slate-400">=</span>
        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#F5BD38] shadow-[0_4px_0_#C78D14] text-white font-display font-bold text-lg lg:text-xl flex items-center justify-center shrink-0">
          16
        </div>
      </div>
    ),
  },
  {
    step: "03",
    title: "CONQUER",
    description:
      "Reach the level's target tile in fewer moves to earn 3 stars, collect coins, and unlock new worlds.",
    icon: Crown,
    accent: "from-amber-400 to-orange-500",
    preview: (
      <div className="flex items-center justify-center gap-3">
        <img
          src="/icons/icon-512.png"
          alt="Kingtile crowned tile"
          width={56}
          height={56}
          className="w-14 h-14 rounded-2xl shadow-md"
        />
        <div className="w-12 h-12 rounded-xl bg-[#F2647A] shadow-[0_4px_0_#C43B51] text-white font-display font-bold text-xl flex items-center justify-center">
          32
        </div>
      </div>
    ),
  },
];

export function HowToPlay() {
  return (
    <section
      id="features"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFBF4]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            Simple To Learn, Deep To Master
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            How to Play Kingtile
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Three intuitive steps turn every swipe into a satisfying chain reaction.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-8">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative bg-white rounded-3xl p-6 lg:p-7 border border-amber-100/90 shadow-[0_12px_36px_rgba(19,26,46,0.06)] flex flex-col items-center text-center"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-md mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <div className="text-xs font-extrabold tracking-widest text-slate-400 uppercase mb-1">
                  Step {item.step}
                </div>
                <h3 className="text-2xl font-display font-bold text-[#131A2E] mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="mt-auto w-full py-4 px-3 rounded-2xl bg-[#F6FAF7] border border-emerald-100">
                  {item.preview}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
