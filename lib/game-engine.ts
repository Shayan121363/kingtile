export type Difficulty = "easy" | "medium" | "hard";

export interface DifficultyConfig {
  id: Difficulty;
  label: string;
  size: number;
  goal: number;
  doubleSpawnChance: number;
  description: string;
  accentColor: string;
}

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    id: "easy",
    label: "Easy",
    size: 3,
    goal: 64,
    doubleSpawnChance: 0,
    description: "Small board, calm spawns. Ideal for beginners.",
    accentColor: "#39C16C",
  },
  medium: {
    id: "medium",
    label: "Medium",
    size: 4,
    goal: 128,
    doubleSpawnChance: 0,
    description: "Standard progression. Balanced challenge.",
    accentColor: "#F59E0B",
  },
  hard: {
    id: "hard",
    label: "Hard",
    size: 5,
    goal: 256,
    doubleSpawnChance: 0.25,
    description: "Big board, 25% double spawns, deepest merges.",
    accentColor: "#F43F5E",
  },
};

export interface TileData {
  id: string;
  value: number;
  isNew?: boolean;
  isMerged?: boolean;
}

export type BoardGrid = (TileData | null)[][];

export interface MoveResult {
  grid: BoardGrid;
  moved: boolean;
  merged: boolean;
  scoreDelta: number;
  mergedAt?: { row: number; col: number; value: number };
  spawnedAt: { row: number; col: number }[];
}

export interface HintPair {
  from: { row: number; col: number };
  to: { row: number; col: number };
  isMerge: boolean;
}

let tileIdCounter = 1;
export function nextTileId(): string {
  tileIdCounter += 1;
  return `tile-${Date.now()}-${tileIdCounter}-${Math.random().toString(36).slice(2, 6)}`;
}

export function createEmptyGrid(size: number): BoardGrid {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => null));
}

export function cloneGrid(grid: BoardGrid): BoardGrid {
  return grid.map((row) =>
    row.map((cell) => (cell ? { ...cell, isNew: false, isMerged: false } : null))
  );
}

export function getEmptyCells(grid: BoardGrid): { row: number; col: number }[] {
  const empty: { row: number; col: number }[] = [];
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (!grid[r][c]) empty.push({ row: r, col: c });
    }
  }
  return empty;
}

export function spawnTile(
  grid: BoardGrid,
  difficulty: Difficulty
): { row: number; col: number } | null {
  const empty = getEmptyCells(grid);
  if (empty.length === 0) return null;
  const pick = empty[Math.floor(Math.random() * empty.length)];
  const fourChance = difficulty === "easy" ? 0.1 : difficulty === "medium" ? 0.2 : 0.28;
  const value = Math.random() < fourChance ? 4 : 2;
  grid[pick.row][pick.col] = {
    id: nextTileId(),
    value,
    isNew: true,
    isMerged: false,
  };
  return pick;
}

export function createInitialGrid(difficulty: Difficulty): BoardGrid {
  const { size } = DIFFICULTY_CONFIGS[difficulty];
  const grid = createEmptyGrid(size);
  const initialCount = size === 3 ? 3 : size === 4 ? 4 : 5;
  for (let i = 0; i < initialCount; i++) {
    spawnTile(grid, difficulty);
  }
  return grid;
}

/** Deterministic starter grid for SSR so initial HTML matches client hydration. */
export function createDeterministicMediumGrid(): BoardGrid {
  const grid = createEmptyGrid(4);
  grid[0][3] = { id: "init-1", value: 4, isNew: false, isMerged: false };
  grid[1][3] = { id: "init-2", value: 2, isNew: false, isMerged: false };
  grid[2][1] = { id: "init-3", value: 2, isNew: false, isMerged: false };
  grid[3][0] = { id: "init-4", value: 2, isNew: false, isMerged: false };
  return grid;
}

export function isAdjacent(
  r1: number,
  c1: number,
  r2: number,
  c2: number
): boolean {
  return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
}

export function performTileMove(
  currentGrid: BoardGrid,
  fromRow: number,
  fromCol: number,
  toRow: number,
  toCol: number,
  difficulty: Difficulty
): MoveResult {
  if (!isAdjacent(fromRow, fromCol, toRow, toCol)) {
    return { grid: currentGrid, moved: false, merged: false, scoreDelta: 0, spawnedAt: [] };
  }

  const source = currentGrid[fromRow]?.[fromCol];
  if (!source) {
    return { grid: currentGrid, moved: false, merged: false, scoreDelta: 0, spawnedAt: [] };
  }

  const target = currentGrid[toRow]?.[toCol];

  // Case 1: Target is empty -> slide tile into empty cell and spawn a new tile
  if (!target) {
    const next = cloneGrid(currentGrid);
    next[toRow][toCol] = { ...source, isNew: false, isMerged: false };
    next[fromRow][fromCol] = null;

    const spawnedAt: { row: number; col: number }[] = [];
    const s1 = spawnTile(next, difficulty);
    if (s1) spawnedAt.push(s1);

    if (
      DIFFICULTY_CONFIGS[difficulty].doubleSpawnChance > 0 &&
      Math.random() < DIFFICULTY_CONFIGS[difficulty].doubleSpawnChance
    ) {
      const s2 = spawnTile(next, difficulty);
      if (s2) spawnedAt.push(s2);
    }

    return {
      grid: next,
      moved: true,
      merged: false,
      scoreDelta: 0,
      spawnedAt,
    };
  }

  // Case 2: Target has matching value -> merge!
  if (target.value === source.value) {
    const next = cloneGrid(currentGrid);
    const mergedValue = source.value * 2;
    next[toRow][toCol] = {
      id: nextTileId(),
      value: mergedValue,
      isNew: false,
      isMerged: true,
    };
    next[fromRow][fromCol] = null;

    const spawnedAt: { row: number; col: number }[] = [];
    const s1 = spawnTile(next, difficulty);
    if (s1) spawnedAt.push(s1);

    if (
      DIFFICULTY_CONFIGS[difficulty].doubleSpawnChance > 0 &&
      Math.random() < DIFFICULTY_CONFIGS[difficulty].doubleSpawnChance
    ) {
      const s2 = spawnTile(next, difficulty);
      if (s2) spawnedAt.push(s2);
    }

    return {
      grid: next,
      moved: true,
      merged: true,
      scoreDelta: mergedValue,
      mergedAt: { row: toRow, col: toCol, value: mergedValue },
      spawnedAt,
    };
  }

  // Case 3: Target has a different value -> invalid move
  return { grid: currentGrid, moved: false, merged: false, scoreDelta: 0, spawnedAt: [] };
}

export function performQuickMerge(
  currentGrid: BoardGrid,
  difficulty: Difficulty
): { grid: BoardGrid; mergeCount: number; scoreDelta: number } {
  const size = currentGrid.length;
  const next = cloneGrid(currentGrid);
  const used = Array.from({ length: size }, () => Array(size).fill(false));
  let mergeCount = 0;
  let scoreDelta = 0;

  const dirs = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (used[r][c] || !next[r][c]) continue;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 &&
          nr < size &&
          nc >= 0 &&
          nc < size &&
          !used[nr][nc] &&
          next[nr][nc] &&
          next[nr][nc]!.value === next[r][c]!.value
        ) {
          const newVal = next[r][c]!.value * 2;
          next[r][c] = {
            id: nextTileId(),
            value: newVal,
            isNew: false,
            isMerged: true,
          };
          next[nr][nc] = null;
          used[r][c] = true;
          used[nr][nc] = true;
          mergeCount += 1;
          scoreDelta += newVal;
          break;
        }
      }
    }
  }

  if (mergeCount > 0) {
    spawnTile(next, difficulty);
  }

  return { grid: next, mergeCount, scoreDelta };
}

export function performHammer(
  currentGrid: BoardGrid,
  row: number,
  col: number
): { grid: BoardGrid; smashed: boolean } {
  if (!currentGrid[row]?.[col]) {
    return { grid: currentGrid, smashed: false };
  }
  const next = cloneGrid(currentGrid);
  next[row][col] = null;
  return { grid: next, smashed: true };
}

export function performBlast(
  currentGrid: BoardGrid
): { grid: BoardGrid; clearedCount: number; scoreDelta: number } {
  const next = cloneGrid(currentGrid);
  const tiles: { row: number; col: number; value: number }[] = [];
  for (let r = 0; r < next.length; r++) {
    for (let c = 0; c < next[r].length; c++) {
      if (next[r][c]) {
        tiles.push({ row: r, col: c, value: next[r][c]!.value });
      }
    }
  }

  if (tiles.length <= 2) {
    return { grid: currentGrid, clearedCount: 0, scoreDelta: 0 };
  }

  tiles.sort((a, b) => a.value - b.value);
  const toClear = tiles.slice(0, Math.min(3, tiles.length - 2));
  let scoreDelta = 0;
  for (const t of toClear) {
    scoreDelta += t.value * 2;
    next[t.row][t.col] = null;
  }

  return { grid: next, clearedCount: toClear.length, scoreDelta };
}

export function findHint(grid: BoardGrid): HintPair | null {
  const size = grid.length;
  const dirs = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  // Prioritize highest-value mergeable pair
  let bestMerge: { pair: HintPair; value: number } | null = null;
  let fallbackSlide: HintPair | null = null;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const cell = grid[r][c];
      if (!cell) continue;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
        const neighbor = grid[nr][nc];
        if (neighbor && neighbor.value === cell.value) {
          if (!bestMerge || cell.value > bestMerge.value) {
            bestMerge = {
              pair: { from: { row: r, col: c }, to: { row: nr, col: nc }, isMerge: true },
              value: cell.value,
            };
          }
        } else if (!neighbor && !fallbackSlide) {
          fallbackSlide = { from: { row: r, col: c }, to: { row: nr, col: nc }, isMerge: false };
        }
      }
    }
  }

  return bestMerge ? bestMerge.pair : fallbackSlide;
}

export function hasAvailableMoves(grid: BoardGrid): boolean {
  const size = grid.length;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const cell = grid[r][c];
      if (!cell) return true;
      if (r + 1 < size && (!grid[r + 1][c] || grid[r + 1][c]!.value === cell.value)) {
        return true;
      }
      if (c + 1 < size && (!grid[r][c + 1] || grid[r][c + 1]!.value === cell.value)) {
        return true;
      }
    }
  }
  return false;
}

export function getHighestTile(grid: BoardGrid): number {
  let max = 0;
  for (const row of grid) {
    for (const cell of row) {
      if (cell && cell.value > max) max = cell.value;
    }
  }
  return max;
}
