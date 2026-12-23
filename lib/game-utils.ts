export type ThemeId =
  | "pastel-gummy"
  | "frosted-crystal"
  | "wooden-toy"
  | "dark-casual"
  | "cozy-cel"
  | "jade-dragon"
  | "ember-dragon";

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  subtitle: string;
  unlockLabel: string;
  boardBg: string;
  cellBg: string;
  isDark?: boolean;
  borderStyle?: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: "pastel-gummy",
    name: "Pastel Gummy",
    subtitle: "Squishy candy jelly tiles",
    unlockLabel: "Default",
    boardBg: "bg-white/95 border-[#DCEEE4]",
    cellBg: "bg-[#E7F3EC]",
  },
  {
    id: "frosted-crystal",
    name: "Frosted Crystal",
    subtitle: "Icy translucent glass",
    unlockLabel: "12 ★ or Ad",
    boardBg: "bg-gradient-to-br from-sky-50/90 to-indigo-50/90 border-sky-200/80 backdrop-blur-md",
    cellBg: "bg-white/70 border border-sky-100",
  },
  {
    id: "wooden-toy",
    name: "Wooden Toy Block",
    subtitle: "Warm painted toy blocks",
    unlockLabel: "24 ★ or Ad",
    boardBg: "bg-[#F3E5D0] border-[#D7B892]",
    cellBg: "bg-[#E6D1B3]",
  },
  {
    id: "dark-casual",
    name: "Dark Casual",
    subtitle: "Neon glow for night play",
    unlockLabel: "Unlocked",
    boardBg: "bg-[#0F1322] border-[#232A45]",
    cellBg: "bg-[#1A2138]",
    isDark: true,
  },
  {
    id: "cozy-cel",
    name: "Cozy Cel-Shaded",
    subtitle: "Storybook outlines and warm light",
    unlockLabel: "36 ★ or Ad",
    boardBg: "bg-[#FFF5E8] border-2 border-[#3C2F2F]",
    cellBg: "bg-[#F7E5CE] border border-[#3C2F2F]/20",
    borderStyle: "border-2 border-[#2E2222]",
  },
  {
    id: "jade-dragon",
    name: "Jade Dragon",
    subtitle: "Emerald scales from the misty peaks",
    unlockLabel: "1,500 Coins",
    boardBg: "bg-[#0A221B] border-[#1B4D3E]",
    cellBg: "bg-[#12352B]",
    isDark: true,
  },
  {
    id: "ember-dragon",
    name: "Ember Dragon",
    subtitle: "Fire scales, golden rims",
    unlockLabel: "3,000 Coins",
    boardBg: "bg-[#240B10] border-[#591A24]",
    cellBg: "bg-[#381219]",
    isDark: true,
  },
];

export function getTileStyle(value: number, theme: ThemeId = "pastel-gummy"): {
  bg: string;
  text: string;
  shadow: string;
  highlight: string;
} {
  if (theme === "dark-casual") {
    const map: Record<number, { bg: string; text: string; shadow: string }> = {
      2: { bg: "bg-[#0EA5E9]", text: "text-white", shadow: "shadow-[0_4px_0_#0369A1]" },
      4: { bg: "bg-[#38BDF8]", text: "text-slate-950", shadow: "shadow-[0_4px_0_#0284C7]" },
      8: { bg: "bg-[#10B981]", text: "text-slate-950", shadow: "shadow-[0_4px_0_#047857]" },
      16: { bg: "bg-[#F59E0B]", text: "text-slate-950", shadow: "shadow-[0_4px_0_#B45309]" },
      32: { bg: "bg-[#F43F5E]", text: "text-white", shadow: "shadow-[0_4px_0_#BE123C]" },
      64: { bg: "bg-[#A855F7]", text: "text-white", shadow: "shadow-[0_4px_0_#7E22CE]" },
      128: { bg: "bg-[#EC4899]", text: "text-white", shadow: "shadow-[0_4px_0_#9D174D]" },
      256: { bg: "bg-[#EAB308]", text: "text-slate-950", shadow: "shadow-[0_4px_0_#A16207]" },
      512: { bg: "bg-[#6366F1]", text: "text-white", shadow: "shadow-[0_4px_0_#4338CA]" },
      1024: { bg: "bg-gradient-to-br from-amber-400 to-rose-500", text: "text-white", shadow: "shadow-[0_4px_0_#9F1239]" },
    };
    const found = map[value] || map[1024];
    return { ...found, highlight: "bg-white/25" };
  }

  if (theme === "wooden-toy") {
    const map: Record<number, { bg: string; text: string; shadow: string }> = {
      2: { bg: "bg-[#E6C79C]", text: "text-[#3B2614]", shadow: "shadow-[0_4px_0_#B89566]" },
      4: { bg: "bg-[#D9A76A]", text: "text-[#3B2614]", shadow: "shadow-[0_4px_0_#A87940]" },
      8: { bg: "bg-[#75B267]", text: "text-[#173014]", shadow: "shadow-[0_4px_0_#4E8542]" },
      16: { bg: "bg-[#E89B48]", text: "text-[#3B2108]", shadow: "shadow-[0_4px_0_#B67023]" },
      32: { bg: "bg-[#D46A52]", text: "text-white", shadow: "shadow-[0_4px_0_#9F4632]" },
      64: { bg: "bg-[#8362B2]", text: "text-white", shadow: "shadow-[0_4px_0_#5B3E87]" },
      128: { bg: "bg-[#4D949E]", text: "text-white", shadow: "shadow-[0_4px_0_#316972]" },
      256: { bg: "bg-[#D9B143]", text: "text-[#3B2614]", shadow: "shadow-[0_4px_0_#A38122]" },
    };
    const found = map[value] || { bg: "bg-[#8B3A3A]", text: "text-white", shadow: "shadow-[0_4px_0_#592020]" };
    return { ...found, highlight: "bg-white/25" };
  }

  if (theme === "frosted-crystal") {
    const map: Record<number, { bg: string; text: string; shadow: string }> = {
      2: { bg: "bg-sky-200/85 border border-white/80", text: "text-sky-900", shadow: "shadow-[0_4px_0_rgba(56,189,248,0.4)]" },
      4: { bg: "bg-cyan-200/85 border border-white/80", text: "text-cyan-900", shadow: "shadow-[0_4px_0_rgba(34,211,238,0.4)]" },
      8: { bg: "bg-emerald-200/85 border border-white/80", text: "text-emerald-900", shadow: "shadow-[0_4px_0_rgba(52,211,153,0.4)]" },
      16: { bg: "bg-amber-200/85 border border-white/80", text: "text-amber-900", shadow: "shadow-[0_4px_0_rgba(251,191,36,0.4)]" },
      32: { bg: "bg-rose-200/85 border border-white/80", text: "text-rose-900", shadow: "shadow-[0_4px_0_rgba(251,113,133,0.4)]" },
      64: { bg: "bg-violet-300/85 border border-white/80", text: "text-violet-950", shadow: "shadow-[0_4px_0_rgba(167,139,250,0.45)]" },
      128: { bg: "bg-fuchsia-300/85 border border-white/80", text: "text-fuchsia-950", shadow: "shadow-[0_4px_0_rgba(232,121,249,0.45)]" },
      256: { bg: "bg-indigo-300/85 border border-white/80", text: "text-indigo-950", shadow: "shadow-[0_4px_0_rgba(129,140,248,0.45)]" },
    };
    const found = map[value] || { bg: "bg-purple-400/90 border border-white", text: "text-white", shadow: "shadow-[0_4px_0_rgba(147,51,234,0.45)]" };
    return { ...found, highlight: "bg-white/60" };
  }

  if (theme === "jade-dragon") {
    const map: Record<number, { bg: string; text: string; shadow: string }> = {
      2: { bg: "bg-[#1D7A5F] border border-[#5CE1B5]/40", text: "text-white", shadow: "shadow-[0_4px_0_#0D4A38]" },
      4: { bg: "bg-[#198C78] border border-[#5CE1B5]/40", text: "text-white", shadow: "shadow-[0_4px_0_#0E584B]" },
      8: { bg: "bg-[#17829B] border border-[#67E8F9]/40", text: "text-white", shadow: "shadow-[0_4px_0_#0D5163]" },
      16: { bg: "bg-[#1479A8] border border-[#7DD3FC]/40", text: "text-white", shadow: "shadow-[0_4px_0_#0B4A68]" },
      32: { bg: "bg-[#7BA628] border border-[#D9F99D]/40", text: "text-white", shadow: "shadow-[0_4px_0_#4E6B15]" },
      64: { bg: "bg-[#C2A027] border border-[#FEF08A]/50", text: "text-slate-950", shadow: "shadow-[0_4px_0_#856C13]" },
      128: { bg: "bg-[#D9B62B] border border-[#FEF9C3]/60", text: "text-slate-950", shadow: "shadow-[0_4px_0_#947914]" },
      256: { bg: "bg-[#7E22CE] border border-[#E9D5FF]/50", text: "text-white", shadow: "shadow-[0_4px_0_#581C87]" },
    };
    const found = map[value] || { bg: "bg-[#6B21A8] border border-amber-300", text: "text-white", shadow: "shadow-[0_4px_0_#3B0764]" };
    return { ...found, highlight: "bg-emerald-200/30" };
  }

  if (theme === "ember-dragon") {
    const map: Record<number, { bg: string; text: string; shadow: string }> = {
      2: { bg: "bg-[#8F2D3B] border border-amber-400/50", text: "text-white", shadow: "shadow-[0_4px_0_#57151F]" },
      4: { bg: "bg-[#B53A30] border border-amber-400/50", text: "text-white", shadow: "shadow-[0_4px_0_#751E17]" },
      8: { bg: "bg-[#D96B27] border border-amber-300/60", text: "text-white", shadow: "shadow-[0_4px_0_#914111]" },
      16: { bg: "bg-[#E28329] border border-amber-200/70", text: "text-white", shadow: "shadow-[0_4px_0_#9E5412]" },
      32: { bg: "bg-[#C92A63] border border-amber-300/60", text: "text-white", shadow: "shadow-[0_4px_0_#85153D]" },
      64: { bg: "bg-[#9333EA] border border-amber-300/60", text: "text-white", shadow: "shadow-[0_4px_0_#6B21A8]" },
      128: { bg: "bg-[#8B2FC9] border border-amber-200/70", text: "text-white", shadow: "shadow-[0_4px_0_#5A1B87]" },
      256: { bg: "bg-[#0D9488] border border-amber-300/70", text: "text-white", shadow: "shadow-[0_4px_0_#0F766E]" },
    };
    const found = map[value] || { bg: "bg-gradient-to-br from-amber-500 to-rose-600 border border-amber-200", text: "text-white", shadow: "shadow-[0_4px_0_#881337]" };
    return { ...found, highlight: "bg-amber-200/35" };
  }

  // Default: Pastel Gummy & Cozy Cel-Shaded (uses authentic Kingtile colors from screenshots)
  const celBorder = theme === "cozy-cel" ? " border-2 border-[#2E2222]" : "";
  const map: Record<number, { bg: string; text: string; shadow: string }> = {
    2: { bg: `bg-[#4FAEEB]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#2F84BD]" },
    4: { bg: `bg-[#3BB9F2]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#218EC2]" },
    8: { bg: `bg-[#46C775]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#279851]" },
    16: { bg: `bg-[#F5BD38]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#C78D14]" },
    32: { bg: `bg-[#F2647A]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#C43B51]" },
    64: { bg: `bg-[#9B72F2]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#6F45CA]" },
    128: { bg: `bg-[#35C46F]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#1E8E4B]" },
    256: { bg: `bg-[#FF8B3D]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#C95D17]" },
    512: { bg: `bg-[#EC4899]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#B8256F]" },
    1024: { bg: `bg-[#8B5CF6]${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#5B21B6]" },
    2048: { bg: `bg-gradient-to-br from-amber-400 to-orange-500${celBorder}`, text: "text-white", shadow: "shadow-[0_4px_0_#B45309]" },
  };
  const found = map[value] || map[2048];
  return { ...found, highlight: "bg-white/40" };
}

export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=io.github.shahzaibyy.kingtile";
export const PRIVACY_POLICY_URL =
  "https://shahzaibyy.github.io/mergepath/privacy/";
