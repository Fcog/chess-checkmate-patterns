import type { MotifData } from '../../lib/motifs';

/**
 * Tactical motifs, grouped by how they work. Demos are stored with White to play. Demos
 * marked with a Lichess id come from the Lichess puzzle database (CC0).
 */
export const groups = [
  'Double attacks',
  'Line tactics',
  'Discoveries',
  'Removing defenders',
  'Trapped pieces',
  'Timing',
  'Promotion',
  'Saving the draw',
];

export const motifs: MotifData[] = [
  // ---------- Double attacks ----------
  {
    id: 'fork',
    name: 'Fork',
    group: 'Double attacks',
    intro:
      'One piece attacks two targets at once, and the opponent can only save one of them. ' +
      'Knights are the classic forking piece, but every piece can do it.',
    fen: 'r3kb2/3ppp2/8/1N6/5B2/8/8/6K1 w - - 0 1',
    solution: ['Nc7+', 'Kd8', 'Nxa8'],
    idea:
      'The knight checks the king and hits the rook in the same move. The king has to step ' +
      'aside, and the rook in the corner falls. A check is the strongest prong of a fork: the ' +
      'opponent has no time to save the other piece.',
    hint: 'Check with the knight from a square that also attacks the rook.',
  },
  // ---------- Line tactics ----------
  {
    id: 'pin',
    name: 'Pin',
    group: 'Line tactics',
    intro:
      'A piece can’t move because it would expose something more valuable behind it — often ' +
      'its own king. Pinned pieces can’t run, and often can’t defend either.',
    fen: '4k2r/3q1ppp/8/8/P7/8/5PPP/5BK1 w - - 0 1',
    solution: ['Bb5', 'Qxb5', 'axb5'],
    idea:
      'The bishop steps between the king and the queen. The queen can’t leave the diagonal ' +
      'without exposing the king, so the best it can do is take the bishop, and the pawn takes ' +
      'back. A pin against the king is absolute: the pinned piece may not move off the line at all.',
    hint: 'Black’s king and queen stand on the same diagonal. Put a defended piece between them.',
  },
  {
    id: 'skewer',
    name: 'Skewer',
    group: 'Line tactics',
    intro:
      'A pin in reverse: attack a valuable piece, and when it moves out of the way, take the ' +
      'piece standing behind it on the same line.',
    fen: '6q1/pp6/4k3/8/8/8/5PPP/5BK1 w - - 0 1',
    solution: ['Bc4+', 'Kd6', 'Bxg8'],
    idea:
      'The bishop checks the king along the diagonal. The king has to step aside, and that ' +
      'opens the line to the queen behind it. Skewers are strongest with a check, so the ' +
      'front piece has no choice.',
    hint: 'The king and the queen share a light diagonal. Check the king along it.',
  },
  {
    id: 'clearance',
    name: 'Clearance',
    group: 'Line tactics',
    intro:
      'Sometimes your own piece is in the way. Clearance moves it off a square, file, rank or diagonal, preferably with a threat, so that another of your pieces can use it.',
    // Lichess puzzle KEn6z
    fen: 'r4r2/1b1n1pbk/p2p2pp/2p5/2P1qPP1/3R1N2/P1B1Q3/2BR2K1 w - - 0 27',
    solution: ['Ng5+', 'hxg5', 'Rh3+', 'Kg8', 'Bxe4'],
    idea:
      'The d3 rook would love to reach h3, but the f3 knight is in the way. 1.Ng5+ clears the third rank with check, and after 1...hxg5 2.Rh3+ the king is driven back and 3.Bxe4 collects the queen. Ask which of your own pieces is blocking the move you want to play.',
    hint: 'Your d3 rook wants to reach h3. What is in the way?',
  },
  {
    id: 'x-ray',
    name: 'X-ray',
    group: 'Line tactics',
    intro:
      'A rook, bishop or queen can act through another piece on its line. Once that piece moves or captures, the one behind it is already there, so a square that looks defended may not be.',
    // Lichess puzzle aiiJL
    fen: '2r3k1/5pp1/p2Qp2p/8/8/q1rR3P/2P2PP1/5RK1 w - - 0 24',
    solution: ['Qxa3', 'Rxa3', 'Rxa3'],
    idea:
      'The black queen on a3 looks safely defended by the c3 rook. But White’s d3 rook looks through c3: after 1.Qxa3 Rxa3 2.Rxa3 White comes out ahead. Count the pieces that stand behind other pieces, too.',
    hint: 'Your d3 rook can see further than it seems.',
  },
  // ---------- Discoveries ----------
  {
    id: 'discovered-attack',
    name: 'Discovered attack',
    group: 'Discoveries',
    intro:
      'Move one piece out of the way of another, and the piece behind attacks. If the moving ' +
      'piece makes a threat of its own, the opponent faces two at once.',
    fen: '3q2k1/p4pp1/8/8/8/3B4/5PPP/3R2K1 w - - 0 1',
    solution: ['Bh7+', 'Kxh7', 'Rxd8'],
    idea:
      'The bishop leaves the d-file with check, and the rook behind it now hits the queen. ' +
      'Black has to deal with the check first, so the queen falls. Giving up the bishop on h7 ' +
      'doesn’t matter: a queen is worth three of them.',
    hint: 'Your rook and Black’s queen are on the same file, with your bishop in between.',
  },
  {
    id: 'discovered-check',
    name: 'Discovered check',
    group: 'Discoveries',
    intro:
      'A discovered attack where the uncovered piece gives check. The moving piece is free to ' +
      'go anywhere, since the opponent must answer the check first.',
    // Lichess puzzle 8mayg
    fen: 'r7/pp4p1/3kbp1p/1P1N4/4P3/8/P1K3PP/3R4 w - - 4 33',
    solution: ['Nb6+', 'Kc5', 'Nxa8'],
    idea:
      'The knight jumps out of the rook’s way, and the rook on d1 checks the king. Black has ' +
      'to move the king, and the knight, now on b6, takes the rook in the corner.',
    hint: 'Your d1 rook is aimed at Black’s king. Where can the knight go to attack something?',
  },
  {
    id: 'double-check',
    name: 'Double check',
    group: 'Discoveries',
    intro:
      'A discovered check where the moving piece gives check too. Nothing can block two checks ' +
      'or capture two pieces at once, so the king has to move.',
    fen: '4k3/1q4pp/8/2P5/4N3/8/6PP/4R1K1 w - - 0 1',
    solution: ['Nd6+', 'Kd8', 'Nxb7+'],
    idea:
      'The knight checks from d6 and uncovers the rook’s check on the e-file. Black can’t take ' +
      'the knight or block, only move the king, and the knight on d6 also hits the queen on b7.',
    hint: 'Your rook and knight can both check the king at once. Which knight move also hits the queen?',
  },
  // ---------- Removing defenders ----------
  {
    id: 'deflection',
    name: 'Deflection',
    group: 'Removing defenders',
    intro:
      'Force a defending piece to leave its post, then take what it was guarding.',
    // Lichess puzzle OkMxb
    fen: '4kr2/1p6/3P2p1/7p/2P5/5R2/6K1/8 w - - 3 42',
    solution: ['d7+', 'Kxd7', 'Rxf8'],
    idea:
      'Black’s king is the only guard of the f8 rook. The pawn check drags the king to d7, ' +
      'and from there it no longer protects f8. A pawn for a rook.',
    hint: 'The f8 rook is guarded only by the king. Check the king with your pawn.',
  },
  {
    id: 'decoy',
    name: 'Decoy',
    group: 'Removing defenders',
    intro:
      'Also called attraction. Sacrifice to lure a piece — usually the king — onto a square ' +
      'where another tactic, such as a fork, hits it.',
    // Lichess puzzle dO7E0
    fen: '5rk1/7q/5pNQ/1p6/p3PP2/8/P5PK/8 w - - 3 40',
    solution: ['Qxh7+', 'Kxh7', 'Nxf8+'],
    idea:
      'The queens come off on h7, and Black’s king has to recapture there. On h7 the king ' +
      'stands a knight’s jump from f8, so the knight takes the rook with check.',
    hint: 'On h7 Black’s king would be a knight’s jump from the f8 rook.',
  },
  {
    id: 'removing-the-guard',
    name: 'Removing the guard',
    group: 'Removing defenders',
    intro:
      'Capture or trade off the piece that defends something, then take the piece it was ' +
      'protecting.',
    // Lichess puzzle gRRoo
    fen: '5r1k/pp5p/2pq1r2/4Q2p/6P1/1B3R1P/PP3P2/5K2 w - - 1 33',
    solution: ['Qxd6', 'Rxd6', 'Rxf8+'],
    idea:
      'The f8 rook has two guards: the queen and the f6 rook. Trading queens on d6 forces the ' +
      'f6 rook to recapture, and with both guards gone the f3 rook takes on f8 with check.',
    hint: 'Count the guards of the f8 rook, then trade one of them off.',
  },
  {
    id: 'overloading',
    name: 'Overloading',
    group: 'Removing defenders',
    intro:
      'A defender with two jobs can often do only one of them. Make it do the first job, and whatever it was also guarding is left alone.',
    // Lichess puzzle 3WseA
    fen: '3qr1k1/5pp1/1p5p/p1bb4/P5N1/1P3Q1P/6PK/2B1R3 w - - 0 30',
    solution: ['Rxe8+', 'Qxe8', 'Qxd5'],
    idea:
      'The black queen guards both the e8 rook and the d5 bishop. After 1.Rxe8+ the queen has to take back, which pulls it away from d5, and 2.Qxd5 wins the bishop. Look for a piece that is guarding two things at once.',
    hint: 'Which black piece is guarding two things?',
  },
  {
    id: 'interference',
    name: 'Interference',
    group: 'Removing defenders',
    intro:
      'Instead of capturing or chasing a defender, put a piece in its way. Once the line between the defender and its target is cut, the target is unprotected.',
    // Lichess puzzle sPPTC
    fen: '6k1/2Br1ppp/p7/1p6/8/1PRn1P1P/P5P1/6K1 w - - 3 32',
    solution: ['Bd6', 'f6', 'Rxd3'],
    idea:
      'The d3 knight is defended only along the d-file, by the d7 rook. 1.Bd6 steps in between and attacks the knight’s protection at its root: the rook can no longer see d3, and the knight falls. Check which lines your opponent’s defence runs along.',
    hint: 'The d7 rook guards the d3 knight. Can you get between them?',
  },
  // ---------- Trapped pieces ----------
  {
    id: 'trapped-piece',
    name: 'Trapped piece',
    group: 'Trapped pieces',
    intro:
      'A piece with no safe square can be won simply by attacking it. Queens that grab pawns, and pieces that stray deep into enemy territory, are the usual victims.',
    // Lichess puzzle cMP2Z
    fen: 'r1b1r1k1/1p1n1pbp/2pp2p1/p2Pp3/2P1P3/P1NB1NP1/1q4PP/R2Q1R1K w - - 0 15',
    solution: ['Na4', 'Qxa1', 'Qxa1'],
    idea:
      'The black queen has taken on b2 and has no good way back. 1.Na4 attacks it, and the best it can do is give itself up for a rook. Before attacking a piece, check every square it could go to.',
    hint: 'The queen on b2 is short of squares.',
  },
  // ---------- Timing ----------
  {
    id: 'zwischenzug',
    name: 'Zwischenzug',
    group: 'Timing',
    intro:
      'German for “in-between move”, also called an intermezzo. Instead of making the expected ' +
      'move, such as a recapture, you first play a stronger threat that has to be answered, and ' +
      'only then carry on.',
    // Lichess puzzle 4kQe6
    fen: '4r1k1/p4p1p/1p4p1/8/8/P1q5/1P4PP/4R2K w - - 0 27',
    solution: ['Rxe8+', 'Kg7', 'bxc3'],
    idea:
      'Black has just captured on c3 and expects the pawn to take back. But 1.bxc3 at once ' +
      'allows 1...Rxe1 mate. The rook takes on e8 first, with check: Black has no time to save ' +
      'the queen, and the pawn takes it a move later. Before you recapture, look for a check, a ' +
      'capture or a threat that you can play first.',
    hint: 'Black has just taken on c3. Before you take back, see what your rook can do with check.',
  },
  {
    id: 'desperado',
    name: 'Desperado',
    group: 'Timing',
    intro:
      'A piece that is going to be lost anyway should sell itself as dearly as possible. Before it goes, let it capture something, ideally with check.',
    // Lichess puzzle 8Q7zl
    fen: 'r1b2rk1/1ppp1p1p/1pn4p/5NqQ/2BP4/8/PP3PPP/R4RK1 w - - 4 16',
    solution: ['Nxh6+', 'Qxh6', 'Qxh6'],
    idea:
      'The f5 knight is attacked and cannot be saved. Rather than lose it for nothing, 1.Nxh6+ takes a pawn with check, and when the queen recaptures, 2.Qxh6 wins the queen. A doomed piece is still a weapon.',
    hint: 'Your f5 knight is in trouble. What can it take with it?',
  },
  // ---------- Promotion ----------
  {
    id: 'underpromotion',
    name: 'Underpromotion',
    group: 'Promotion',
    intro:
      'A pawn reaching the last rank does not have to become a queen. A knight can give a check or a fork that a queen cannot.',
    // Lichess puzzle RhjAM
    fen: '5K2/2q1P3/5kp1/7p/8/6PP/8/8 w - - 0 58',
    solution: ['e8=N+', 'Kf5', 'Nxc7'],
    idea:
      'A new queen would not give check here. 1.e8=N+ does, and it attacks the black queen at the same time, so 2.Nxc7 follows. Before you promote, ask what each piece would do on that square.',
    hint: 'A queen is not the only choice. What would a knight attack from e8?',
  },
  // ---------- Saving the draw ----------
  {
    id: 'perpetual-check',
    name: 'Perpetual check',
    group: 'Saving the draw',
    goal: { kind: 'draw', label: 'Save the draw', done: 'Perpetual check: the game is drawn. Well done.' },
    intro:
      'When you are behind, a king that cannot escape your checks saves the game: if the same position keeps coming back, it is a draw.',
    // Lichess puzzle Sao69
    fen: 'r1bq1r2/ppp3k1/7n/4p1pB/4Q2p/3P3P/PPP3PN/R3b2K w - - 0 21',
    solution: ['Qg6+', 'Kh8', 'Qxh6+', 'Kg8', 'Qg6+', 'Kh8', 'Qh6+'],
    idea:
      'White is well behind in material, but the black king has no shelter. The queen checks from g6 and h6 again and again, and Black can never step out of them, so the game is drawn. When you are losing, look for checks before you give up.',
    hint: 'You are far behind. Can the black king ever get away from your queen?',
  },
];
