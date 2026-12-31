import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { DrawShape } from 'chessground/draw';
import type { Color, Key } from 'chessground/types';
import { legalDests } from '../../lib/helpers';
import { movesToFind } from '../../lib/motifs';
import {
  checkMove,
  hintButtonState,
  hintShapes,
  nextHintMove,
  playSan,
  refutation,
  type HintStep,
  type Puzzle,
} from '../../lib/puzzle';
import { playBadMove, playGoodMove } from '../../lib/sounds';
import type { Promotion } from './Board';

/** Stable identity so the board effect does not re-run on every render. */
const NO_DESTS = new Map<Key, Key[]>();
const REPLY_DELAY = 550;
/** How long the opponent's answer to a wrong move stays on the board. */
const WRONG_SHOW = 2000;
const REVEAL_STEP = 750;

export type Attempt =
  | { kind: 'idle' }
  | { kind: 'progress'; hero: string; reply: string }
  /** `reply` is the opponent's answer shown on the board; null means the move stalemated. */
  | { kind: 'wrong'; san: string; reply: string | null }
  /** `mate`: the player's last move gave checkmate. */
  | { kind: 'solved'; revealed: boolean; mate?: boolean };

/**
 * Board state for playing through one puzzle at a time. Call `load` to switch to another
 * puzzle (or to restart the current one).
 */
export function usePuzzle(initial: Puzzle | undefined, onSolved: (id: string) => void) {
  const [puzzle, setPuzzle] = useState(initial);
  const [fen, setFen] = useState(initial?.fen ?? new Chess().fen());
  const [ply, setPly] = useState(0);
  /** The solution line being followed: the main one, or an alternative the player chose. */
  const [line, setLine] = useState<string[]>(initial?.solution ?? []);
  const [played, setPlayed] = useState<string[]>([]);
  const [attempt, setAttempt] = useState<Attempt>({ kind: 'idle' });
  const [busy, setBusy] = useState(false);
  const [lastMove, setLastMove] = useState<Key[] | undefined>(undefined);
  const [showHint, setShowHint] = useState(false);
  /** How far the hint button has revealed the next move; reset whenever that move changes. */
  const [hintStep, setHintStep] = useState<HintStep>(0);
  const [syncKey, setSyncKey] = useState(0);
  /** Temporary position while a wrong move and its answer are shown; `fen` stays the real one. */
  const [displayFen, setDisplayFen] = useState<string | undefined>(undefined);

  const timers = useRef<number[]>([]);
  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);
  const schedule = useCallback((delay: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, delay));
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const load = useCallback(
    (next: Puzzle | undefined) => {
      clearTimers();
      setPuzzle(next);
      setLine(next?.solution ?? []);
      if (next) setFen(next.fen);
      setPly(0);
      setPlayed([]);
      setAttempt({ kind: 'idle' });
      setBusy(false);
      setLastMove(undefined);
      setDisplayFen(undefined);
      setShowHint(false);
      setHintStep(0);
      setSyncKey((k) => k + 1);
    },
    [clearTimers],
  );

  const game = useMemo(() => new Chess(fen), [fen]);
  const dests = useMemo(() => legalDests(game), [game]);
  const shownGame = useMemo(() => (displayFen ? new Chess(displayFen) : game), [displayFen, game]);
  const heroColor: Color = useMemo(
    () => (new Chess(puzzle?.fen ?? fen).turn() === 'w' ? 'white' : 'black'),
    [puzzle, fen],
  );
  const isDone = attempt.kind === 'solved';
  const locked = isDone || busy;
  const moves = puzzle ? movesToFind(puzzle) : 1;

  // Only point at a move while the player can actually play it.
  const hintMove = useMemo(
    () => (showHint && !locked && !displayFen ? nextHintMove(fen, line, ply) : null),
    [showHint, locked, displayFen, fen, line, ply],
  );
  const shapes = useMemo(() => hintShapes(hintMove, hintStep) as DrawShape[], [hintMove, hintStep]);
  const canAdvanceHint = hintMove !== null && hintStep < 2;
  const advanceHint = useCallback(() => {
    if (canAdvanceHint) setHintStep((step) => (step + 1) as HintStep);
  }, [canAdvanceHint]);
  // One button for every step: the first press shows the text, later ones reveal the move.
  const hintButton = hintButtonState(showHint, hintStep);
  const pressHint = useCallback(() => {
    if (!showHint) setShowHint(true);
    else advanceHint();
  }, [showHint, advanceHint]);

  const onMove = useCallback(
    (from: Key, to: Key, promotion?: Promotion) => {
      if (locked || !puzzle) return;
      const result = checkMove(puzzle, fen, played, from, to, promotion);

      if (result.kind === 'illegal') {
        setSyncKey((k) => k + 1);
        return;
      }

      if (result.kind === 'wrong') {
        // Let the opponent answer on the board so the player sees why the move fails, then
        // put the position back.
        playBadMove();
        const reply = refutation(result.fen, result.to);
        const previousLastMove = lastMove;
        clearTimers();
        setBusy(true);
        setAttempt({ kind: 'wrong', san: result.san, reply: reply?.san ?? null });
        setDisplayFen(result.fen);
        setLastMove([from, to]);
        if (reply) {
          schedule(REPLY_DELAY, () => {
            setDisplayFen(reply.fen);
            setLastMove([reply.from as Key, reply.to as Key]);
          });
        }
        schedule(REPLY_DELAY + WRONG_SHOW, () => {
          setDisplayFen(undefined);
          setLastMove(previousLastMove);
          setBusy(false);
          setSyncKey((k) => k + 1);
        });
        return;
      }

      playGoodMove();
      setHintStep(0);
      const nextPly = ply + 1;
      setPlayed((prev) => [...prev, result.san]);
      setFen(result.fen);
      setPly(nextPly);
      setLastMove([from, to]);

      if (result.solved) {
        setAttempt({ kind: 'solved', revealed: false, mate: new Chess(result.fen).isCheckmate() });
        onSolved(puzzle.id);
        return;
      }

      // The defender's reply is played automatically on odd plies.
      setLine(result.line);
      const replySan = result.line[nextPly];
      setBusy(true);
      schedule(REPLY_DELAY, () => {
        const reply = playSan(result.fen, replySan);
        setPlayed((prev) => [...prev, reply.san]);
        setFen(reply.fen);
        setPly(nextPly + 1);
        setLastMove([reply.from as Key, reply.to as Key]);
        setAttempt({ kind: 'progress', hero: result.san, reply: reply.san });
        setBusy(false);
      });
    },
    [clearTimers, fen, lastMove, locked, onSolved, played, ply, puzzle, schedule],
  );

  const reveal = useCallback(() => {
    if (!puzzle) return;
    clearTimers();
    setDisplayFen(undefined);
    setHintStep(0);
    setBusy(true);
    let cursor = fen;
    const remaining = line.slice(ply);
    remaining.forEach((san, i) => {
      schedule(i * REVEAL_STEP, () => {
        const move = playSan(cursor, san);
        cursor = move.fen;
        setPlayed((prev) => [...prev, move.san]);
        setFen(move.fen);
        setPly(ply + i + 1);
        setLastMove([move.from as Key, move.to as Key]);
        if (i === remaining.length - 1) {
          setBusy(false);
          setAttempt({ kind: 'solved', revealed: true });
        }
      });
    });
  }, [clearTimers, fen, line, ply, puzzle, schedule]);

  return {
    puzzle,
    load,
    reset: () => load(puzzle),
    reveal,
    attempt,
    played,
    ply,
    busy,
    isDone,
    moves,
    heroColor,
    showHint,
    setShowHint,
    hintStep,
    canAdvanceHint,
    advanceHint,
    hintButton,
    pressHint,
    canReset: !(ply === 0 && attempt.kind === 'idle'),
    boardProps: {
      fen: displayFen ?? fen,
      orientation: heroColor,
      turnColor: (shownGame.turn() === 'w' ? 'white' : 'black') as Color,
      dests: locked ? NO_DESTS : dests,
      lastMove,
      check: shownGame.inCheck(),
      viewOnly: locked,
      onMove,
      syncKey,
      shapes,
    },
  };
}
