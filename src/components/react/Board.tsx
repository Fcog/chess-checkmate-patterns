import { useEffect, useRef, useState } from 'react';
import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { DrawShape } from 'chessground/draw';
import type { Color, Key } from 'chessground/types';

/** The pieces a pawn can become, by chess.js letter. */
const PROMOTIONS = [
  { letter: 'q', role: 'queen' },
  { letter: 'r', role: 'rook' },
  { letter: 'b', role: 'bishop' },
  { letter: 'n', role: 'knight' },
] as const;

export type Promotion = (typeof PROMOTIONS)[number]['letter'];

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      /** Chessground's element for a piece; its stylesheet draws the image. */
      piece: { className: string };
    }
  }
}

export type Props = {
  fen: string;
  orientation: Color;
  turnColor: Color;
  dests: Map<Key, Key[]>;
  lastMove?: Key[];
  check: boolean;
  viewOnly: boolean;
  /** `promotion` is set when a pawn reaches the last rank: the piece the player chose. */
  onMove: (from: Key, to: Key, promotion?: Promotion) => void;
  /** Bump to force a re-sync even when `fen` is unchanged (e.g. reverting a wrong move). */
  syncKey: number;
  /** Show rank and file labels. Read once when the board mounts. */
  coordinates?: boolean;
  className?: string;
  /** Hint arrows and circles drawn on top of the board. */
  shapes?: DrawShape[];
};

export function Board(props: Props) {
  const el = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  // Kept in a ref so the handler chessground holds always calls the latest closure,
  // and so the mount effect can build its config from the current props.
  const latest = useRef(props);
  latest.current = props;
  /** A pawn move waiting for the player to choose the new piece. */
  const [pending, setPending] = useState<{ from: Key; to: Key; color: Color } | null>(null);

  useEffect(() => {
    if (!el.current) return;
    const initial = latest.current;
    api.current = Chessground(el.current, {
      // Mount straight into the puzzle position — without this, chessground starts
      // from the default opening setup and animates out of it on first paint.
      fen: initial.fen,
      orientation: initial.orientation,
      turnColor: initial.turnColor,
      lastMove: initial.lastMove,
      check: initial.check,
      coordinates: initial.coordinates ?? true,
      animation: { enabled: true, duration: 200 },
      highlight: { lastMove: true, check: true },
      draggable: { showGhost: true },
      movable: {
        free: false,
        showDests: true,
        color: initial.viewOnly ? undefined : initial.turnColor,
        dests: initial.dests,
        events: {
          after: (from, to) => {
            const piece = api.current?.state.pieces.get(to);
            if (piece?.role === 'pawn' && (to[1] === '8' || to[1] === '1')) {
              setPending({ from, to, color: piece.color });
            } else {
              latest.current.onMove(from, to);
            }
          },
        },
      },
    });
    return () => {
      api.current?.destroy();
      api.current = null;
    };
  }, []);

  const sync = () => {
    api.current?.set({
      fen: props.fen,
      orientation: props.orientation,
      turnColor: props.turnColor,
      lastMove: props.lastMove,
      check: props.check,
      // Lock via movable.color rather than chessground's viewOnly: viewOnly is only read
      // when the board DOM is (re)built, so flipping orientation while locked would
      // leave the board without drag listeners for good.
      movable: {
        free: false,
        color: props.viewOnly ? undefined : props.turnColor,
        dests: props.dests,
      },
    });
  };

  useEffect(() => {
    setPending(null);
    sync();
  }, [
    props.fen,
    props.orientation,
    props.turnColor,
    props.lastMove,
    props.check,
    props.viewOnly,
    props.dests,
    props.syncKey,
  ]);

  // After the sync above, so a re-sync never leaves stale hint shapes behind.
  useEffect(() => {
    api.current?.setAutoShapes(props.shapes ?? []);
  }, [props.shapes, props.fen, props.syncKey]);

  const choose = (promotion: Promotion) => {
    if (!pending) return;
    setPending(null);
    latest.current.onMove(pending.from, pending.to, promotion);
  };

  /** Takes the pawn back without playing the move. */
  const cancel = () => {
    setPending(null);
    sync();
  };

  return (
    <>
      <div className={props.className ? `board ${props.className}` : 'board'} ref={el} />
      {pending && (
        <div
          className="promotion"
          role="dialog"
          aria-modal="true"
          aria-label="Choose a piece to promote to"
          onClick={cancel}
          onKeyDown={(e) => e.key === 'Escape' && cancel()}
        >
          <div className="promotion-choices" onClick={(e) => e.stopPropagation()}>
            {PROMOTIONS.map(({ letter, role }, i) => (
              <button
                key={letter}
                type="button"
                className="cg-wrap"
                aria-label={`Promote to ${role}`}
                title={role}
                autoFocus={i === 0}
                onClick={() => choose(letter)}
              >
                <piece className={`${role} ${pending.color}`} />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
