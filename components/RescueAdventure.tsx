"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CloudRain, Coins, Home, Lock, Mountain, Trees, Unlock } from "lucide-react";

interface Zone {
  id: string;
  name: string;
  unlockRequirement: string;
  unlocked: boolean;
  icon: React.ElementType;
  gradient: string;
  story: string;
  characters: { name: string; emoji: string; cost: string }[];
}

const ZONES: Zone[] = [
  {
    id: "rainy-meadow",
    name: "Rainy Meadow",
    unlockRequirement: "Open from start",
    unlocked: true,
    icon: CloudRain,
    gradient: "from-sky-500 to-blue-600",
    story:
      "A storm hit the kingdom overnight. The meadow is flooding and the little ones are stranded. Win levels, earn coins, and bring them to the shelter!",
    characters: [
      { name: "Kitten", emoji: "🐱", cost: "60 coins" },
      { name: "Puppy", emoji: "🐶", cost: "80 coins" },
      { name: "Chick", emoji: "🐤", cost: "100 coins" },
      { name: "Bunny", emoji: "🐰", cost: "120 coins" },
    ],
  },
  {
    id: "hungry-village",
    name: "Hungry Village",
    unlockRequirement: "Complete Meadow",
    unlocked: false,
    icon: Home,
    gradient: "from-amber-500 to-orange-600",
    story:
      "Help the villagers rebuild their cozy homes and restock the royal bakery with coins earned from puzzle victories.",
    characters: [
      { name: "Villagers", emoji: "🏡", cost: "150 coins" },
      { name: "Baker", emoji: "🥐", cost: "180 coins" },
    ],
  },
  {
    id: "misty-forest",
    name: "Misty Forest",
    unlockRequirement: "Opens at 30 ★",
    unlocked: false,
    icon: Trees,
    gradient: "from-emerald-600 to-teal-700",
    story:
      "Earn stars on the level map to push back the storm clouds and rescue the woodland creatures.",
    characters: [
      { name: "Fox", emoji: "🦊", cost: "200 coins" },
      { name: "Owl", emoji: "🦉", cost: "220 coins" },
      { name: "Deer", emoji: "🦌", cost: "240 coins" },
      { name: "Bear", emoji: "🐻", cost: "260 coins" },
    ],
  },
  {
    id: "dragon-peak",
    name: "Dragon Peak",
    unlockRequirement: "Opens at 55 ★",
    unlocked: false,
    icon: Mountain,
    gradient: "from-purple-600 to-rose-600",
    story:
      "Climb to the highest peaks of the kingdom to save legendary companions and hatch the royal dragon.",
    characters: [
      { name: "Dragon", emoji: "🐉", cost: "350 coins" },
      { name: "Eagle / Griffin", emoji: "🦅", cost: "320 coins" },
    ],
  },
];

export function RescueAdventure() {
  const [activeZoneId, setActiveZoneId] = useState<string>(ZONES[0].id);
  const activeZone = ZONES.find((z) => z.id === activeZoneId) ?? ZONES[0];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFBF4]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            Story Meta-Progression
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Unlock New Worlds – Rescue Adventure
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Every level you win pays coins. Spend them to rescue stranded animals and
            villagers across four themed zones!
          </p>
        </div>

        {/* Zone Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
          {ZONES.map((zone) => {
            const Icon = zone.icon;
            const isActive = zone.id === activeZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveZoneId(zone.id)}
                className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl font-display font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#131A2E] text-white border-[#131A2E] shadow-md"
                    : "bg-white text-slate-700 border-slate-200 hover:border-sky-300"
                }`}
              >
                {zone.unlocked ? (
                  <Unlock className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Lock className="w-4 h-4 text-amber-500" />
                )}
                <Icon className="w-4 h-4" />
                {zone.name}
              </button>
            );
          })}
        </div>

        {/* Active Zone Showcase */}
        <motion.div
          key={activeZone.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-white rounded-[2rem] p-5 sm:p-8 border border-sky-100 shadow-[0_18px_50px_rgba(19,26,46,0.07)]"
        >
          {/* Left: Authentic Screenshot or Zone Card */}
          <div
            className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${activeZone.gradient} aspect-[4/3] flex items-center justify-center`}
          >
            {activeZone.id === "rainy-meadow" ? (
              <div className="w-full h-full p-4 pb-0 flex items-end justify-center">
                <img
                  src="/screenshots/rescue-adventure.png"
                  alt="Kingtile Rescue Adventure Rainy Meadow"
                  width={1280}
                  height={2400}
                  loading="lazy"
                  className="h-full w-auto object-contain object-bottom drop-shadow-[0_16px_28px_rgba(0,0,0,0.35)]"
                />
              </div>
            ) : activeZone.id === "misty-forest" ? (
              <div className="w-full h-full p-4 pb-0 flex items-end justify-center">
                <img
                  src="/screenshots/rescue-forest.png"
                  alt="Kingtile Rescue Adventure Misty Forest"
                  width={1280}
                  height={2400}
                  loading="lazy"
                  className="h-full w-auto object-contain object-bottom drop-shadow-[0_16px_28px_rgba(0,0,0,0.35)]"
                />
              </div>
            ) : (
              <div
                className={`relative w-full h-full bg-gradient-to-br ${activeZone.gradient} flex flex-col items-center justify-center p-6 text-white text-center overflow-hidden`}
              >
                {/* Decorative concentric rings and soft glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-56 h-56 rounded-full border border-white/15"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-80 h-80 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-40 h-40 rounded-full bg-white/15 blur-2xl"
                />
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-white/20 backdrop-blur border border-white/25 shadow-lg flex items-center justify-center mb-4">
                  <Lock className="w-8 h-8" />
                </div>
                <h3 className="relative z-10 text-2xl font-display font-bold mb-1">
                  {activeZone.name}
                </h3>
                <p className="relative z-10 text-white/85 text-sm font-semibold">
                  {activeZone.unlockRequirement}
                </p>
              </div>
            )}

            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur text-white text-xs font-bold flex items-center gap-1.5">
              {activeZone.unlocked ? (
                <>
                  <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                  Unlocked
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  {activeZone.unlockRequirement}
                </>
              )}
            </div>
          </div>

          {/* Right: Story & Characters */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-3">
              <Coins className="w-3.5 h-3.5" />
              {activeZone.unlockRequirement}
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#131A2E] mb-3">
              {activeZone.name}
            </h3>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              {activeZone.story}
            </p>

            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Characters to Rescue
            </div>
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5 sm:gap-3">
              {activeZone.characters.map((ch) => (
                <div
                  key={ch.name}
                  className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-2xl bg-slate-50 border border-slate-100 min-w-0"
                >
                  <span className="text-2xl shrink-0" role="img" aria-label={ch.name}>
                    {ch.emoji}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[#131A2E] truncate">
                      {ch.name}
                    </div>
                    <div className="text-xs font-semibold text-amber-600">
                      {ch.cost}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
