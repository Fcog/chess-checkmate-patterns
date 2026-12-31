import { Chess, type Move, type PieceSymbol } from 'chess.js';
import { bestMoves } from './material-search';
import type { Goal } from './topics';

/** Anything the trainer can play through: a motif or a practice exercise. */
export type Puzzle = {
  id: string;
  goal: Goal;
  fen: string;
  solution: string[];
  /** Other winning lines. Each ends on the player's move and may be longer than `solution`. */
  alternatives?: string[][];
  hint?: string;
};

/** The main solution followed by any alternative lines. */
export function solutionLines(puzzle: Puzzle): string[][] {
  return [puzzle.solution, ...(puzzle.alternatives ?? [])];
}

export type MoveResult =
  | { kind: 'illegal' }
  | { kind: 'wrong'; san: string; fen: string; to: string }
  /** `line` is the solution line the player is now following. */
  | { kind: 'correct'; san: string; fen: string; solved: boolean; line: string[] };

/**
 * Checks the player's move against every solution line that matches the moves played so
 * far. Any move that gives checkmate counts as correct and solves the puzzle, even if it
 * isn't in a solution line.
 */
export function checkMove(
  puzzle: Puzzle,
  fen: string,
  played: string[],
  from: string,
  to: string,
  /** The piece a pawn becomes; ignored for other moves. */
  promotion = 'q',
): MoveResult {
  const ply = played.length;
  const chess = new Chess(fen);
  let san: string;
  try {
    san = chess.move({ from, to, promotion }).san;
  } catch {
    return { kind: 'illegal' };
  }

  const line = solutionLines(puzzle).find(
    (candidate) => candidate[ply] === san && played.every((move, i) => candidate[i] === move),
  );
  if (chess.isCheckmate()) {
    return { kind: 'correct', san, fen: chess.fen(), solved: true, line: line ?? puzzle.solution };
  }
  if (!line) return { kind: 'wrong', san, fen: chess.fen(), to };
  return { kind: 'correct', san, fen: chess.fen(), solved: ply + 1 >= line.length, line };
}

/** Plays a move from the solution and reports where it went. */
export function playSan(fen: string, san: string) {
  const chess = new Chess(fen);
  const move = chess.move(san);
  return { san: move.san, from: move.from, to: move.to, fen: chess.fen() };
}

/** How much of the next move the hint has revealed: nothing, the piece, or the full move. */
export type HintStep = 0 | 1 | 2;

export type HintMove = { from: string; to: string };

/** The move the player is expected to play next, or null if the line has ended. */
export function nextHintMove(fen: string, line: string[], ply: number): HintMove | null {
  const san = line[ply];
  if (!san) return null;
  try {
    const { from, to } = playSan(fen, san);
    return { from, to };
  } catch {
    return null;
  }
}

/** Board shapes for a hint: a circle on the piece, then an arrow for the whole move. */
export function hintShapes(
  move: HintMove | null,
  step: HintStep,
): { orig: string; dest?: string; brush: string }[] {
  if (!move || step === 0) return [];
  if (step === 1) return [{ orig: move.from, brush: 'green' }];
  return [{ orig: move.from, dest: move.to, brush: 'green' }];
}

/** What the hint button offers next: the text hint, then the piece, then the move. */
export type HintButtonState = 'hint' | 'piece' | 'move' | 'done';

export function hintButtonState(showHint: boolean, step: HintStep): HintButtonState {
  if (!showHint) return 'hint';
  return (['piece', 'move', 'done'] as const)[step];
}

export type Reply = { san: string; from: string; to: string; fen: string };

const PIECE_VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

/** Can the side to move give checkmate right now? */
function hasMateInOne(chess: Chess): boolean {
  return chess.moves().some((san) => {
    chess.move(san);
    const mate = chess.isCheckmate();
    chess.undo();
    return mate;
  });
}

/**
 * A plausible answer to the player's wrong move, to show on the board. `fen` is the position
 * after the wrong move and `movedTo` the square the player's piece went to. Prefers replies
 * that leave no mate in one, then those that come out best in material once the captures
 * that follow are played out, then natural-looking ones: taking the piece that just moved,
 * checks, other captures, king moves. There's no engine and quiet threats are not seen, so
 * this illustrates rather than proves the refutation. Returns null when the defender has no legal move (stalemate).
 */
export function refutation(fen: string, movedTo: string): Reply | null {
  const chess = new Chess(fen);
  const replies = chess.moves({ verbose: true });
  if (replies.length === 0) return null;

  // Material comes before looks: taking the piece that just moved may miss a bigger prize.
  const strongest = new Set(bestMoves(fen, 0));

  const score = (move: Move): number => {
    chess.move(move);
    const allowsMate = hasMateInOne(chess);
    chess.undo();
    let natural = 0;
    if (move.to === movedTo && move.captured) natural = 4;
    else if (move.san.includes('+')) natural = 3;
    else if (move.captured) natural = 2 + PIECE_VALUE[move.captured] / 10;
    else if (move.piece === 'k') natural = 1;
    return (allowsMate ? 0 : 100) + (strongest.has(move.san) ? 10 : 0) + natural;
  };

  // Highest score wins; ties keep chess.js move order, so the choice is deterministic.
  let best = replies[0];
  let bestScore = score(best);
  for (const move of replies.slice(1)) {
    const s = score(move);
    if (s > bestScore) {
      best = move;
      bestScore = s;
    }
  }
  chess.move(best);
  return { san: best.san, from: best.from, to: best.to, fen: chess.fen() };
}
