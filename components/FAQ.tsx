"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What is Kingtile?",
    a: "Kingtile: Merge Number Puzzle is a casual, level-based number-merging game for Android. Drag matching tiles together to double their values, charge the Blast gauge, earn coins, and rescue adorable characters across themed worlds.",
  },
  {
    q: "How do I merge number tiles?",
    a: "Drag any tile onto an adjacent neighbor (up, down, left, or right) with the same number—for example, 4 + 4 = 8. You can also slide a tile into an adjacent empty cell, which spawns a new tile on the board.",
  },
  {
    q: "Is Kingtile free to play?",
    a: "Yes! Kingtile is free to download and play on Google Play. You can earn coins by winning levels, completing daily missions, claiming daily login rewards, or watching optional rewarded ads.",
  },
  {
    q: "Can I play without an internet connection?",
    a: "Yes. Every level and board mode works completely offline—no Wi-Fi, mobile data, or account login required.",
  },
  {
    q: "What are the available difficulty modes?",
    a: "Kingtile features three board difficulties: Easy (3×3 with calm spawns), Medium (4×4 standard progression), and Hard (5×5 with 25% double spawns and deeper merge combinations).",
  },
  {
    q: "What are boosters?",
    a: "Boosters help you get out of tight spots: Undo reverses your last move, Quick Merge combines every adjacent matching pair in one tap, Hammer smashes any single tile, Hint highlights a smart move, and Blast bursts the board once charged.",
  },
  {
    q: "How many levels are available?",
    a: "There are 36 handcrafted levels across the difficulty boards, with goals ranging from 32 up to 1024, plus special challenges like Clear the Ice, Cascade, and Time Attack win streaks.",
  },
  {
    q: "Where can I download Kingtile?",
    a: "You can download Kingtile directly from the Google Play Store by clicking any Download button on this page.",
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFBF4]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-purple-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`bg-white rounded-2xl border overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? "border-purple-200 shadow-[0_10px_28px_rgba(124,58,237,0.08)]"
                    : "border-slate-200/80 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-[#131A2E]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-purple-600" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
