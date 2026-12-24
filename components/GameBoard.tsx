"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BoardGrid, HintPair, isAdjacent } from "@/lib/game-engine";
import { THEMES, ThemeId } from "@/lib/game-utils";
import { GameTile } from "./GameTile";

export interface FloatingScore {
  id: string;
  row: number;
  col: number;
  text: string;
}

interface GameBoardProps {
  grid: BoardGrid;
  theme: ThemeId;
  hammerMode: boolean;
  hint: HintPair | null;
  floatingScores: FloatingScore[];
  invalidCell: { row: number; col: number } | null;
  onMove: (fromRow: number, fromCol: number, toRow: number, toCol: number) => void;
  onHammerSmash: (row: number, col: number) => void;
}

export function GameBoard({
  grid,
  theme,
  hammerMode,
  hint,
  floatingScores,
  invalidCell,
  onMove,
  onHammerSmash,
}: GameBoardProps) {
  const size = grid.length;
  const themeDef = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  const [selected, setSelected] = useState<{ row: number; col: number } | null>(null);
  const [dragState, setDragState] = useState<{
    row: number;
    col: number;
    startX: number;
    startY: number;
    dx: number;
    dy: number;
    pointerId: number;
  } | null>(null);

  useEffect(() => {
    setSelected(null);
    setDragState(null);
  }, [grid, hammerMode]);

  const handlePointerDown = (
    e: React.PointerEvent,
    row: number,
    col: number
  ) => {
    const cell = grid[row][col];

    if (hammerMode) {
      if (cell) {
        onHammerSmash(row, col);
      }
      return;
    }

    // If a tile was already selected via tap and user taps an adjacent cell
    if (selected) {
      if (selected.row === row && selected.col === col) {
        setSelected(null);
        return;
      }
      if (isAdjacent(selected.row, selected.col, row, col)) {
        onMove(selected.row, selected.col, row, col);
        setSelected(null);
        return;
      }
    }

    if (!cell) {
      setSelected(null);
      return;
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
    setDragState({
      row,
      col,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
      dy: 0,
      pointerId: e.pointerId,
    });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState || dragState.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    setDragState((prev) => (prev ? { ...prev, dx, dy } : null));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragState || dragState.pointerId !== e.pointerId) return;

    const { row, col, dx, dy } = dragState;
    const threshold = 18;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX < 8 && absY < 8) {
      // Treat as a tap/click to select
      setSelected((prev) =>
        prev && prev.row === row && prev.col === col ? null : { row, col }
      );
      setDragState(null);
      return;
    }

    let targetRow = row;
    let targetCol = col;

    if (absX > absY && absX >= threshold) {
      targetCol += dx > 0 ? 1 : -1;
    } else if (absY >= absX && absY >= threshold) {
      targetRow += dy > 0 ? 1 : -1;
    }

    setDragState(null);
    setSelected(null);

    if (
      (targetRow !== row || targetCol !== col) &&
      targetRow >= 0 &&
      targetRow < size &&
      targetCol >= 0 &&
      targetCol < size
    ) {
      onMove(row, col, targetRow, targetCol);
    }
  };

  const handlePointerCancel = () => {
    setDragState(null);
  };

  const gridColsClass =
    size === 3
      ? "grid-cols-3"
      : size === 4
        ? "grid-cols-4"
        : "grid-cols-5";

  const gapClass = size === 5 ? "gap-1.5 sm:gap-2.5" : "gap-2 sm:gap-3";

  return (
    <div
      className={`relative w-full max-w-[390px] aspect-square mx-auto rounded-3xl p-3 sm:p-4 border-2 shadow-[0_14px_40px_rgba(19,26,46,0.08)] touch-none select-none transition-colors ${themeDef.boardBg}`}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      <div className={`grid ${gridColsClass} ${gapClass} w-full h-full`}>
        {grid.map((rowArr, r) =>
          rowArr.map((cell, c) => {
            const isDragged =
              dragState !== null && dragState.row === r && dragState.col === c;
            const isSel =
              selected !== null && selected.row === r && selected.col === c;
            const isHintFrom =
              hint !== null && hint.from.row === r && hint.from.col === c;
            const isHintTo =
              hint !== null && hint.to.row === r && hint.to.col === c;
            const isInvalid =
              invalidCell !== null &&
              invalidCell.row === r &&
              invalidCell.col === c;
            const isAdjacentTarget =
              selected !== null && isAdjacent(selected.row, selected.col, r, c);

            const scoresHere = floatingScores.filter(
              (fs) => fs.row === r && fs.col === c
            );

            return (
              <div
                key={`${r}-${c}`}
                onPointerDown={(e) => handlePointerDown(e, r, c)}
                className={[
                  "relative transition-colors",
                  size === 5 ? "rounded-lg sm:rounded-xl" : "rounded-xl sm:rounded-2xl",
                  themeDef.cellBg,
                  isAdjacentTarget && !cell
                    ? "ring-2 ring-emerald-400/70 bg-emerald-100/50 cursor-pointer"
                    : "",
                ].join(" ")}
              >
                {cell && (
                  <GameTile
                    key={cell.id}
                    value={cell.value}
                    theme={theme}
                    size={size}
                    isSelected={isSel}
                    isHintFrom={isHintFrom}
                    isHintTo={isHintTo}
                    isHammerMode={hammerMode}
                    isInvalid={isInvalid}
                    isNew={cell.isNew}
                    isMerged={cell.isMerged}
                    isDragging={isDragged}
                    dragOffset={
                      isDragged
                        ? {
                            x: Math.max(-48, Math.min(48, dragState.dx)),
                            y: Math.max(-48, Math.min(48, dragState.dy)),
                          }
                        : null
                    }
                  />
                )}

                <AnimatePresence>
                  {scoresHere.map((fs) => (
                    <motion.div
                      key={fs.id}
                      initial={{ opacity: 1, y: 0, scale: 0.8 }}
                      animate={{ opacity: 0, y: -32, scale: 1.15 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      className="pointer-events-none absolute inset-x-0 -top-2 z-40 text-center font-display font-bold text-sm sm:text-base text-amber-500 drop-shadow-[0_2px_2px_rgba(0,0,0,0.25)]"
                    >
                      {fs.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
