"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  CalendarCheck,
  Coins,
  Flame,
  Star,
  Target,
  Timer,
  Trophy,
} from "lucide-react";

const SEVEN_DAY_REWARDS = [
  { day: 1, coins: 20 },
  { day: 2, coins: 30 },
  { day: 3, coins: 40 },
  { day: 4, coins: 50 },
  { day: 5, coins: 60 },
  { day: 6, coins: 80 },
  { day: 7, coins: 150 },
];

const REWARD_PILLARS = [
  {
    title: "Daily Missions",
    desc: "Complete 3 fresh objectives every day—like winning levels, hitting x3 combos, or firing Blast.",
    icon: Target,
    color: "bg-sky-100 text-sky-700",
  },
  {
    title: "Win Streaks & Time Attack",
    desc: "Win 5 levels in a row to unlock high-speed Time Attack streak challenges.",
    icon: Timer,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Stars & Level Progression",
    desc: "Beat par move counts to earn up to 3 stars per level and unlock new Rescue zones and themes.",
    icon: Star,
    color: "bg-amber-100 text-amber-700",
  },
  {
    title: "Local Leaderboard",
    desc: "Track your top 3 best runs on Easy, Medium, and Hard boards right on your device.",
    icon: Trophy,
    color: "bg-purple-100 text-purple-700",
  },
];

export function Rewards() {
  const [claimedDay, setClaimedDay] = useState<number>(1);

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F3F8FF] to-[#FFFBF4]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4" />
            Always Something to Earn
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Rewards &amp; Progression
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Daily login bonuses, missions, win streaks, and star milestones keep every session rewarding.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Animated 7-Day Reward Calendar */}
          <div className="bg-white rounded-[2rem] p-5 sm:p-8 border border-amber-100 shadow-[0_14px_40px_rgba(19,26,46,0.06)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                    <CalendarCheck className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#131A2E]">
                      7-Day Login Rewards
                    </h3>
                    <p className="text-xs text-slate-500">
                      Come back every day for bigger coin drops
                    </p>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Day {claimedDay} Active
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {SEVEN_DAY_REWARDS.map((item) => {
                  const isDay7 = item.day === 7;
                  const isClaimed = item.day <= claimedDay;
                  return (
                    <motion.button
                      key={item.day}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setClaimedDay(item.day)}
                      className={`${
                        isDay7 ? "col-span-2" : ""
                      } p-2 sm:p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                        isClaimed
                          ? "bg-gradient-to-br from-amber-400 to-orange-500 border-amber-300 text-white shadow-md"
                          : "bg-emerald-50/60 border-emerald-100 text-[#131A2E] hover:border-amber-300"
                      }`}
                    >
                      <div
                        className={`text-[10px] font-extrabold uppercase tracking-wider mb-1 ${
                          isClaimed ? "text-amber-100" : "text-slate-400"
                        }`}
                      >
                        Day {item.day}
                      </div>
                      <div className="flex items-center justify-center gap-1 font-display font-bold text-sm sm:text-lg tabular-nums">
                        <Coins
                          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                            isClaimed ? "text-amber-100" : "text-amber-500"
                          }`}
                        />
                        {item.coins}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Star Progression Bar */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600 mb-2">
                <span className="inline-flex items-center gap-1.5 text-[#131A2E]">
                  <Flame className="w-4 h-4 text-orange-500" />
                  Star Milestone Progress
                </span>
                <span className="text-amber-600">21 / 55 ★ Dragon Peak</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden p-0.5">
                <div className="h-full w-[40%] rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
              </div>
            </div>
          </div>

          {/* 4 Pillars Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {REWARD_PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_10px_30px_rgba(19,26,46,0.05)] hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(19,26,46,0.08)] transition-all duration-200 flex flex-col"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl ${p.color} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#131A2E] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
