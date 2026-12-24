"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Flame,
  Hammer,
  HelpCircle,
  Lightbulb,
  Palette,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Undo2,
  Zap,
} from "lucide-react";
import {
  BoardGrid,
  DIFFICULTY_CONFIGS,
  Difficulty,
  HintPair,
  cloneGrid,
  createDeterministicMediumGrid,
  createInitialGrid,
  findHint,
  getHighestTile,
  hasAvailableMoves,
  performBlast,
  performHammer,
  performQuickMerge,
  performTileMove,
} from "@/lib/game-engine";
import { THEMES, ThemeId } from "@/lib/game-utils";
import { FloatingScore, GameBoard } from "./GameBoard";

interface HistoryEntry {
  grid: BoardGrid;
  score: number;
  moves: number;
  blastCharge: number;
}

const STORAGE_KEYS = {
  bestScores: "kingtile_demo_best_scores_v1",
  highestTiles: "kingtile_demo_highest_tiles_v1",
  theme: "kingtile_demo_theme_v1",
};

const BLAST_MAX = 12;

export function GameDemo() {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [theme, setTheme] = useState<ThemeId>("pastel-gummy");
  const [grid, setGrid] = useState<BoardGrid>(() => createDeterministicMediumGrid());
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const invalidTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const floatingTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [coins, setCoins] = useState(150);
  const [blastCharge, setBlastCharge] = useState(0);
  const [undoLeft, setUndoLeft] = useState(3);
  const [quickMergeLeft, setQuickMergeLeft] = useState(3);
  const [hintLeft, setHintLeft] = useState(3);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [hammerMode, setHammerMode] = useState(false);
  const [hint, setHint] = useState<HintPair | null>(null);
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);
  const [invalidCell, setInvalidCell] = useState<{ row: number; col: number } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showHowTo, setShowHowTo] = useState(false);
  const [victoryDismissed, setVictoryDismissed] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const [bestScores, setBestScores] = useState<Record<Difficulty, number>>({
    easy: 0,
    medium: 0,
    hard: 0,
  });
  const [bestTiles, setBestTiles] = useState<Record<Difficulty, number>>({
    easy: 0,
    medium: 0,
    hard: 0,
  });

  // Load persisted best scores & theme from LocalStorage
  useEffect(() => {
    try {
      const savedBest = localStorage.getItem(STORAGE_KEYS.bestScores);
      if (savedBest) setBestScores(JSON.parse(savedBest));
      const savedTiles = localStorage.getItem(STORAGE_KEYS.highestTiles);
      if (savedTiles) setBestTiles(JSON.parse(savedTiles));
      const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) as ThemeId | null;
      if (savedTheme && THEMES.some((t) => t.id === savedTheme)) {
        setTheme(savedTheme);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const timers = floatingTimersRef.current;
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
      if (invalidTimerRef.current) clearTimeout(invalidTimerRef.current);
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
    };
  }, []);

  const highestTile = getHighestTile(grid);
  const config = DIFFICULTY_CONFIGS[difficulty];
  const progressPct = Math.min(100, Math.round((highestTile / config.goal) * 100));

  const updateRecords = useCallback(
    (nextScore: number, nextGrid: BoardGrid, diff: Difficulty) => {
      const topTile = getHighestTile(nextGrid);
      setBestScores((prev) => {
        if (nextScore <= prev[diff]) return prev;
        const updated = { ...prev, [diff]: nextScore };
        try {
          localStorage.setItem(STORAGE_KEYS.bestScores, JSON.stringify(updated));
        } catch {}
        return updated;
      });
      setBestTiles((prev) => {
        if (topTile <= prev[diff]) return prev;
        const updated = { ...prev, [diff]: topTile };
        try {
          localStorage.setItem(STORAGE_KEYS.highestTiles, JSON.stringify(updated));
        } catch {}
        return updated;
      });
    },
    []
  );

  const startNewGame = useCallback((nextDiff: Difficulty) => {
    setDifficulty(nextDiff);
    setGrid(createInitialGrid(nextDiff));
    setScore(0);
    setMoves(0);
    setBlastCharge(0);
    setUndoLeft(3);
    setQuickMergeLeft(3);
    setHintLeft(3);
    setHistory([]);
    setHammerMode(false);
    setHint(null);
    setHasWon(false);
    setVictoryDismissed(false);
    setIsGameOver(false);
    setStatusMessage(null);
  }, []);

  const pushFloatingScore = (row: number, col: number, text: string) => {
    const id = `${Date.now()}-${Math.random()}`;
    setFloatingScores((prev) => [...prev, { id, row, col, text }]);
    const t = setTimeout(() => {
      setFloatingScores((prev) => prev.filter((item) => item.id !== id));
      floatingTimersRef.current.delete(t);
    }, 700);
    floatingTimersRef.current.add(t);
  };

  const flashStatus = (msg: string) => {
    if (statusTimerRef.current) {
      clearTimeout(statusTimerRef.current);
    }
    setStatusMessage(msg);
    statusTimerRef.current = setTimeout(() => {
      setStatusMessage(null);
      statusTimerRef.current = null;
    }, 2200);
  };

  const handleMove = (
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
  ) => {
    if (isGameOver) return;
    setHint(null);

    const result = performTileMove(
      grid,
      fromRow,
      fromCol,
      toRow,
      toCol,
      difficulty
    );

    if (!result.moved) {
      setInvalidCell({ row: fromRow, col: fromCol });
      if (invalidTimerRef.current) clearTimeout(invalidTimerRef.current);
      invalidTimerRef.current = setTimeout(() => {
        setInvalidCell(null);
        invalidTimerRef.current = null;
      }, 350);
      flashStatus("Drag onto an empty cell or matching tile!");
      return;
    }

    setHistory((prev) => [
      ...prev.slice(-14),
      {
        grid: cloneGrid(grid),
        score,
        moves,
        blastCharge,
      },
    ]);

    const nextScore = score + result.scoreDelta;
    const nextMoves = moves + 1;
    const nextBlast = result.merged
      ? Math.min(BLAST_MAX, blastCharge + 1)
      : blastCharge;

    setGrid(result.grid);
    setScore(nextScore);
    setMoves(nextMoves);
    setBlastCharge(nextBlast);

    if (result.merged && result.mergedAt) {
      pushFloatingScore(
        result.mergedAt.row,
        result.mergedAt.col,
        `+${result.scoreDelta}`
      );
      setCoins((c) => c + 2);
    }

    updateRecords(nextScore, result.grid, difficulty);

    const newTop = getHighestTile(result.grid);
    if (!hasWon && newTop >= config.goal) {
      setHasWon(true);
      setCoins((c) => c + 50);
    }

    if (!hasAvailableMoves(result.grid)) {
      setIsGameOver(true);
    }
  };

  const handleUndo = () => {
    if (undoLeft <= 0 || history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setGrid(last.grid);
    setScore(last.score);
    setMoves(last.moves);
    setBlastCharge(last.blastCharge);
    setUndoLeft((u) => u - 1);
    setIsGameOver(false);
    setHammerMode(false);
    setHint(null);
    flashStatus("Last move undone");
  };

  const handleQuickMerge = () => {
    if (quickMergeLeft <= 0 || isGameOver) return;
    const result = performQuickMerge(grid, difficulty);
    if (result.mergeCount === 0) {
      flashStatus("No adjacent matching pairs to merge!");
      return;
    }

    setHistory((prev) => [
      ...prev.slice(-14),
      { grid: cloneGrid(grid), score, moves, blastCharge },
    ]);

    const nextScore = score + result.scoreDelta;
    setGrid(result.grid);
    setScore(nextScore);
    setMoves((m) => m + 1);
    setQuickMergeLeft((q) => q - 1);
    setBlastCharge((b) => Math.min(BLAST_MAX, b + result.mergeCount));
    setCoins((c) => c + result.mergeCount * 2);
    setHint(null);
    updateRecords(nextScore, result.grid, difficulty);

    if (!hasWon && getHighestTile(result.grid) >= config.goal) {
      setHasWon(true);
      setCoins((c) => c + 50);
    }
    if (!hasAvailableMoves(result.grid)) {
      setIsGameOver(true);
    }
    flashStatus(`Quick Merge combined ${result.mergeCount} pair${result.mergeCount > 1 ? "s" : ""}!`);
  };

  const handleToggleHammer = () => {
    if (hammerMode) {
      setHammerMode(false);
      return;
    }
    if (coins < 60) {
      flashStatus("Need 60 coins — earn more by merging or refill!");
      return;
    }
    setHammerMode(true);
    setHint(null);
    flashStatus("Tap any tile to smash it!");
  };

  const handleHammerSmash = (row: number, col: number) => {
    if (!hammerMode) return;
    const res = performHammer(grid, row, col);
    if (!res.smashed) return;

    setHistory((prev) => [
      ...prev.slice(-14),
      { grid: cloneGrid(grid), score, moves, blastCharge },
    ]);
    setGrid(res.grid);
    setCoins((c) => Math.max(0, c - 60));
    setHammerMode(false);
    setIsGameOver(false);
    pushFloatingScore(row, col, "SMASH!");
    flashStatus("Tile smashed!");
  };

  const handleHint = () => {
    if (hintLeft <= 0 || isGameOver) return;
    const found = findHint(grid);
    if (!found) {
      flashStatus("No moves available!");
      return;
    }
    setHint(found);
    setHintLeft((h) => h - 1);
    flashStatus(
      found.isMerge
        ? "Highlighted a matching merge pair!"
        : "Highlighted an open slide move!"
    );
  };

  const handleBlast = () => {
    if (blastCharge < BLAST_MAX || isGameOver) return;
    const res = performBlast(grid);
    if (res.clearedCount === 0) {
      flashStatus("Need more tiles on the board to Blast!");
      return;
    }
    setHistory((prev) => [
      ...prev.slice(-14),
      { grid: cloneGrid(grid), score, moves, blastCharge },
    ]);
    const nextScore = score + res.scoreDelta;
    setGrid(res.grid);
    setScore(nextScore);
    setBlastCharge(0);
    setCoins((c) => c + 10);
    updateRecords(nextScore, res.grid, difficulty);
    flashStatus(`BLAST! Cleared ${res.clearedCount} small tiles (+10 coins)`);
  };

  const handleThemeChange = (nextTheme: ThemeId) => {
    setTheme(nextTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
    } catch {}
  };

  return (
    <section
      id="play-demo"
      className="scroll-mt-20 relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#EFFAF4] via-[#F7FCFA] to-[#FFFBF4] border-y border-emerald-100/80"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold tracking-wide uppercase mb-4">
            <Sparkles className="w-4 h-4" />
            Interactive Playable Demo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#131A2E] tracking-tight">
            Play Kingtile Right Here
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Drag any tile onto a matching neighbor to merge, or slide into an empty cell.
            Switch boards, test boosters, and reach the goal tile!
          </p>
        </div>

        {/* Game Console Card */}
        <div className="relative bg-white/90 backdrop-blur-md rounded-[2rem] p-4 sm:p-8 shadow-[0_24px_70px_rgba(19,26,46,0.10)] border border-emerald-100">
          {/* Top Controls Row: Difficulty + Theme + How to Play */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-3.5 sm:gap-4 pb-5 mb-5 border-b border-slate-100">
            {/* Difficulty Selector */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl w-full md:w-auto justify-center">
              {(["easy", "medium", "hard"] as Difficulty[]).map((d) => {
                const cfg = DIFFICULTY_CONFIGS[d];
                const active = difficulty === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => startNewGame(d)}
                    className={`flex-1 md:flex-none text-center px-2.5 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "bg-white text-[#131A2E] shadow-sm"
                        : "text-slate-500 hover:text-[#131A2E]"
                    }`}
                  >
                    {cfg.label} {cfg.size}×{cfg.size}
                  </button>
                );
              })}
            </div>

            {/* Theme Quick-Switch & How-To */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 w-full md:w-auto">
              <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-2 rounded-xl min-w-0">
                <Palette className="w-4 h-4 text-purple-600 shrink-0" />
                <select
                  aria-label="Select demo board theme"
                  value={theme}
                  onChange={(e) => handleThemeChange(e.target.value as ThemeId)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-[#131A2E] focus:outline-none cursor-pointer min-w-0 max-w-full"
                >
                  {THEMES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setShowHowTo((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                How to Play
              </button>

              <button
                type="button"
                onClick={() => startNewGame(difficulty)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#131A2E] hover:bg-[#1E2947] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                New Game
              </button>
            </div>
          </div>

          {/* Collapsible How-To Strip */}
          <AnimatePresence>
            {showHowTo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-5"
              >
                <div className="bg-sky-50/90 border border-sky-200 rounded-2xl p-4 text-sm text-slate-700 grid sm:grid-cols-3 gap-3">
                  <div>
                    <strong className="text-sky-900 block">1. Drag or Tap</strong>
                    Drag any tile onto an adjacent neighbor (or tap a tile, then tap an adjacent cell).
                  </div>
                  <div>
                    <strong className="text-sky-900 block">2. Merge or Slide</strong>
                    Matching numbers combine (e.g., 4 + 4 = 8). Sliding into an empty cell spawns a new tile.
                  </div>
                  <div>
                    <strong className="text-sky-900 block">3. Charge &amp; Blast</strong>
                    Merges charge the Blast bar. Use Undo, Quick Merge, Hammer, or Hint if you get stuck!
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main 2-Column Layout: Board on Left/Center, HUD & Boosters */}
          <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
            {/* Left: Board + Blast Bar + Status */}
            <div className="flex flex-col items-center min-w-0">
              {/* Goal Bar */}
              <div className="w-full max-w-[390px] mb-4">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-600 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[#131A2E]">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                    GOAL {config.goal}
                  </span>
                  <span>
                    Highest: <strong className="text-purple-700">{highestTile}</strong>
                  </span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/70">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 24 }}
                  />
                </div>
              </div>

              {/* Relative wrapper for Board + Victory / GameOver Overlays */}
              <div className="relative w-full max-w-[390px]">
                <GameBoard
                  grid={grid}
                  theme={theme}
                  hammerMode={hammerMode}
                  hint={hint}
                  floatingScores={floatingScores}
                  invalidCell={invalidCell}
                  onMove={handleMove}
                  onHammerSmash={handleHammerSmash}
                />

                {/* Victory Overlay */}
                <AnimatePresence>
                  {hasWon && !victoryDismissed && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      className="absolute inset-0 z-40 rounded-3xl bg-[#131A2E]/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-white"
                    >
                      <div className="flex gap-1.5 mb-3">
                        {[0, 1, 2].map((i) => (
                          <Star
                            key={i}
                            className="w-8 h-8 text-amber-400 fill-amber-400 drop-shadow"
                          />
                        ))}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-1">
                        Goal {config.goal} Reached!
                      </h3>
                      <p className="text-slate-200 text-sm mb-5">
                        Score: <strong>{score}</strong> • Moves: <strong>{moves}</strong> • +50 Demo Coins!
                      </p>
                      <div className="flex flex-wrap gap-3 justify-center">
                        <button
                          type="button"
                          onClick={() => setVictoryDismissed(true)}
                          className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm transition-colors cursor-pointer"
                        >
                          Keep Merging
                        </button>
                        <button
                          type="button"
                          onClick={() => startNewGame(difficulty)}
                          className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm transition-colors cursor-pointer"
                        >
                          Play Again
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Game Over Overlay */}
                <AnimatePresence>
                  {isGameOver && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      className="absolute inset-0 z-40 rounded-3xl bg-[#131A2E]/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-white"
                    >
                      <h3 className="text-2xl font-bold mb-1">No Moves Left!</h3>
                      <p className="text-slate-300 text-sm mb-5">
                        Final Score: <strong>{score}</strong> • Highest Tile:{" "}
                        <strong>{highestTile}</strong>
                      </p>
                      <div className="flex flex-wrap gap-3 justify-center">
                        {undoLeft > 0 && history.length > 0 && (
                          <button
                            type="button"
                            onClick={handleUndo}
                            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm cursor-pointer"
                          >
                            Undo Move
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => startNewGame(difficulty)}
                          className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm cursor-pointer"
                        >
                          Try Again
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Blast Gauge */}
              <div className="w-full max-w-[390px] mt-4">
                <button
                  type="button"
                  onClick={handleBlast}
                  disabled={blastCharge < BLAST_MAX}
                  className={`relative w-full h-11 rounded-2xl overflow-hidden border transition-all flex items-center justify-center gap-2 font-display font-bold text-sm ${
                    blastCharge >= BLAST_MAX
                      ? "bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white border-amber-300 shadow-lg shadow-orange-500/30 animate-pulse cursor-pointer"
                      : "bg-slate-100 text-slate-700 border-slate-200 cursor-default"
                  }`}
                >
                  {blastCharge < BLAST_MAX && (
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-400/80 to-amber-400/80 transition-all duration-300"
                      style={{ width: `${(blastCharge / BLAST_MAX) * 100}%` }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5 tabular-nums">
                    <Flame className="w-4 h-4" />
                    {blastCharge >= BLAST_MAX
                      ? "TAP TO FIRE BLAST!"
                      : `BLAST ${blastCharge}/${BLAST_MAX}`}
                  </span>
                </button>
              </div>

              {/* Feedback Toast */}
              <div className="min-h-8 mt-2.5 flex items-center justify-center text-center">
                <AnimatePresence mode="wait">
                  {statusMessage && (
                    <motion.span
                      key={statusMessage}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-xs sm:text-sm font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full"
                    >
                      {statusMessage}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Stats + Boosters */}
            <div className="flex flex-col gap-4 min-w-0 w-full max-w-[440px] lg:max-w-none mx-auto">
              {/* Score / Best / Coins Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Score
                  </div>
                  <div className="text-2xl font-display font-bold text-[#131A2E] tabular-nums">
                    {score}
                  </div>
                </div>
                <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5" /> Best ({config.label})
                  </div>
                  <div className="text-2xl font-display font-bold text-amber-900 tabular-nums">
                    {Math.max(score, bestScores[difficulty])}
                  </div>
                </div>
                <div className="bg-purple-50/70 border border-purple-200/70 rounded-2xl p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
                    Highest Tile
                  </div>
                  <div className="flex items-baseline flex-wrap gap-x-1.5 tabular-nums">
                    <span className="text-2xl font-display font-bold text-purple-900">
                      {highestTile}
                    </span>
                    <span className="text-[11px] font-semibold text-purple-500">
                      Best {Math.max(highestTile, bestTiles[difficulty])}
                    </span>
                  </div>
                </div>
                <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-2xl p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Demo Coins
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-display font-bold text-emerald-900 tabular-nums">
                      {coins}
                    </span>
                    {coins < 60 && (
                      <button
                        type="button"
                        onClick={() => setCoins((c) => c + 120)}
                        className="text-[11px] font-bold bg-emerald-600 text-white px-2 py-1 rounded-lg cursor-pointer hover:bg-emerald-500"
                      >
                        +120
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Boosters Panel */}
              <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Boosters
                  </span>
                  <span className="text-xs text-slate-500 font-medium tabular-nums">
                    Moves: <strong>{moves}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-3 gap-y-4 pt-1">
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={undoLeft <= 0 || history.length === 0}
                    className="relative flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl bg-[#F2647A] disabled:bg-slate-200 disabled:text-slate-400 text-white font-display font-bold text-xs shadow-[0_4px_0_#C43B51] disabled:shadow-none active:translate-y-0.5 transition-all cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[10px] font-extrabold">
                      ×{undoLeft}
                    </span>
                    <Undo2 className="w-5 h-5" />
                    UNDO
                  </button>

                  <button
                    type="button"
                    onClick={handleQuickMerge}
                    disabled={quickMergeLeft <= 0 || isGameOver}
                    className="relative flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl bg-[#F59E0B] disabled:bg-slate-200 disabled:text-slate-400 text-white font-display font-bold text-xs shadow-[0_4px_0_#B45309] disabled:shadow-none active:translate-y-0.5 transition-all cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded-full bg-amber-200 text-slate-950 text-[10px] font-extrabold">
                      ×{quickMergeLeft}
                    </span>
                    <Zap className="w-5 h-5" />
                    QUICK MERGE
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleHammer}
                    className={`relative flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl font-display font-bold text-xs active:translate-y-0.5 transition-all cursor-pointer ${
                      hammerMode
                        ? "bg-rose-600 text-white ring-4 ring-rose-300 shadow-[0_4px_0_#9F1239]"
                        : "bg-[#8B5CF6] text-white shadow-[0_4px_0_#5B21B6]"
                    }`}
                  >
                    <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[10px] font-extrabold">
                      60🪙
                    </span>
                    <Hammer className="w-5 h-5" />
                    {hammerMode ? "CANCEL" : "HAMMER"}
                  </button>

                  <button
                    type="button"
                    onClick={handleHint}
                    disabled={hintLeft <= 0 || isGameOver}
                    className="relative flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl bg-[#3B82F6] disabled:bg-slate-200 disabled:text-slate-400 text-white font-display font-bold text-xs shadow-[0_4px_0_#1D4ED8] disabled:shadow-none active:translate-y-0.5 transition-all cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[10px] font-extrabold">
                      ×{hintLeft}
                    </span>
                    <Lightbulb className="w-5 h-5" />
                    HINT
                  </button>
                </div>
              </div>

              {/* Difficulty Info Note */}
              <div className="text-xs text-slate-500 bg-slate-50 rounded-xl p-3 border border-slate-100">
                <strong className="text-[#131A2E]">{config.label} Mode:</strong>{" "}
                {config.description}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
