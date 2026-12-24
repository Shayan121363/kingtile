"use client";

import React from "react";
import { motion } from "framer-motion";
import { ThemeId, getTileStyle } from "@/lib/game-utils";

interface GameTileProps {
  value: number;
  theme: ThemeId;
  size: number;
  isSelected?: boolean;
  isHintFrom?: boolean;
  isHintTo?: boolean;
  isHammerMode?: boolean;
  isInvalid?: boolean;
  isNew?: boolean;
  isMerged?: boolean;
  dragOffset?: { x: number; y: number } | null;
  isDragging?: boolean;
}

export function GameTile({
  value,
  theme,
  size,
  isSelected,
  isHintFrom,
  isHintTo,
  isHammerMode,
  isInvalid,
  isNew,
  isMerged,
  dragOffset,
  isDragging,
}: GameTileProps) {
  const style = getTileStyle(value, theme);

  const fontSizeClass =
    size === 5
      ? value >= 1024
        ? "text-xs sm:text-sm"
        : value >= 100
          ? "text-sm sm:text-base"
          : "text-base sm:text-xl"
      : size === 4
        ? value >= 1024
          ? "text-sm sm:text-base"
          : value >= 100
            ? "text-lg sm:text-xl"
            : "text-xl sm:text-2xl"
        : value >= 100
          ? "text-xl sm:text-2xl"
          : "text-2xl sm:text-3xl";

  return (
    <motion.div
      initial={
        isNew
          ? { scale: 0.45, opacity: 0 }
          : isMerged
            ? { scale: 1.22 }
            : false
      }
      animate={{
        scale: isDragging ? 1.08 : 1,
        opacity: 1,
        x: dragOffset ? dragOffset.x : 0,
        y: dragOffset ? dragOffset.y : 0,
      }}
      transition={
        isDragging
          ? { type: "tween", duration: 0 }
          : { type: "spring", stiffness: 460, damping: 28 }
      }
      className={[
        "relative w-full h-full flex items-center justify-center select-none font-display font-bold tracking-tight transition-shadow",
        size === 5 ? "rounded-lg sm:rounded-xl" : "rounded-xl sm:rounded-2xl",
        style.bg,
        style.text,
        style.shadow,
        isDragging ? "z-30 shadow-2xl cursor-grabbing" : "z-10 cursor-grab",
        isSelected ? "ring-4 ring-amber-400 ring-offset-2" : "",
        isHintFrom || isHintTo
          ? "ring-4 ring-sky-400 animate-pulse"
          : "",
        isHammerMode
          ? "cursor-crosshair hover:ring-4 hover:ring-rose-500 hover:scale-95"
          : "",
        isInvalid ? "animate-shake" : "",
      ].join(" ")}
    >
      {/* Authentic Kingtile glossy top-left highlight pill */}
      <span
        className={`pointer-events-none absolute rounded-full ${
          size === 5
            ? "top-1 left-1.5 w-3 sm:w-4 h-1 sm:h-1.5"
            : "top-1.5 left-2 w-4 sm:w-5 h-1.5"
        } ${style.highlight}`}
      />
      <span className={`relative z-10 drop-shadow-sm ${fontSizeClass}`}>
        {value}
      </span>
    </motion.div>
  );
}
