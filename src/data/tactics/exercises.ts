import type { ExerciseData } from '../../lib/exercises';

/** Tactical motifs currently available in the Practice section filter. */
export const practiceIds: string[] = [
  'fork',
  'pin',
  'skewer',
  'discovered-attack',
  'discovered-check',
  'double-check',
  'deflection',
  'decoy',
  'removing-the-guard',
  'zwischenzug',
  'overloading',
  'interference',
  'clearance',
  'x-ray',
  'trapped-piece',
  'desperado',
  'underpromotion',
  'perpetual-check',
];

/**
 * Practice exercises. Each line ends on the move that wins the material. Exercises marked
 * with a Lichess id come from the Lichess puzzle database (CC0); the tests check every
 * line with a material search (src/lib/material-search.ts).
 */
export const exercises: ExerciseData[] = [
  {
    id: 'fork-1',
    motifId: 'fork',
    fen: '2q2rk1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1',
    solution: ['Ne7+', 'Kh8', 'Nxc8'],
    hint: 'Black’s king and queen are a knight’s jump apart from the same square.',
  },
  {
    id: 'fork-2',
    motifId: 'fork',
    fen: 'r4bk1/6pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1',
    solution: ['Qd5+', 'Kh8', 'Qxa8'],
    hint: 'The a8 rook and the g8 king share a light square on the long diagonals.',
  },
  {
    id: 'fork-3',
    motifId: 'fork',
    fen: '6k1/R3bppp/8/8/8/8/6PP/5BK1 b - - 0 1',
    solution: ['Bc5+', 'Kh1', 'Bxa7'],
    hint: 'One diagonal leads to the king, the other to the rook. Find where they cross.',
  },
  {
    id: 'fork-4',
    motifId: 'fork',
    fen: '6k1/5ppp/8/8/3n4/8/5PPP/2Q2RK1 b - - 0 1',
    solution: ['Ne2+', 'Kh1', 'Nxc1'],
    hint: 'White’s king is boxed in by its own pawns and rook. A knight check hits more than the king.',
  },
  {
    id: 'fork-5',
    motifId: 'fork',
    fen: '3q2k1/5ppp/8/8/8/8/6PP/R4BK1 b - - 0 1',
    solution: ['Qd4+', 'Kh1', 'Qxa1'],
    hint: 'The a1 rook is undefended. Which check also lines up with it?',
  },
  {
    id: 'fork-6',
    motifId: 'fork',
    fen: '6k1/2p1q1p1/5p2/8/8/2R2B1P/P5P1/7K b - - 0 1',
    solution: ['Qe1+', 'Kh2', 'Qxc3'],
    alternatives: [['Qe1+', 'Kh2', 'Qe5+', 'g3', 'Qxc3']],
    hint: 'The c3 rook has no defender. A queen check on the back rank can line up with it.',
  },
  {
    id: 'fork-7',
    motifId: 'fork',
    fen: '3rk3/4bpp1/3p4/1n2p3/4P3/5N1P/2Q3PK/8 w - - 0 1',
    solution: ['Qc6+', 'Kf8', 'Qxb5'],
    hint: 'The b5 knight is loose, and Black’s king sits on the e8–a4 diagonal.',
  },
  {
    id: 'fork-8',
    motifId: 'fork',
    fen: '1k6/1p4q1/6p1/7p/7P/PB4P1/6K1/5R2 b - - 0 1',
    solution: ['Qb2+', 'Rf2', 'Qxb3'],
    hint: 'Nothing guards the b3 bishop. Find a check on the second rank that also hits it.',
  },
  {
    id: 'fork-9',
    motifId: 'fork',
    fen: '4r3/r4pkp/6p1/8/6Q1/7P/5PP1/6K1 w - - 0 1',
    solution: ['Qd4+', 'Kg8', 'Qxa7'],
    hint: 'The a7 rook has no defender. One queen check on the long diagonal also lines up with it.',
  },
  {
    id: 'fork-10',
    motifId: 'fork',
    fen: '3r4/k3bp2/1p2p1p1/p7/8/8/PPQ3PP/6K1 w - - 0 1',
    solution: ['Qc7+', 'Ka6', 'Qxe7'],
    hint: 'Black’s king and the e7 bishop stand on the same rank, and nothing guards the bishop.',
  },
  {
    id: 'fork-11',
    motifId: 'fork',
    fen: '4k3/p3n1p1/5p1p/4p3/r3P3/7P/P3QPP1/6K1 w - - 0 1',
    solution: ['Qb5+', 'Kf8', 'Qxa4'],
    hint: 'The a4 rook is loose, and Black’s king sits on the e8–a4 diagonal.',
  },
  {
    id: 'fork-12',
    motifId: 'fork',
    fen: '1r3k2/bp5p/p4pp1/4p3/2P1P2n/1P3P1P/P2Q2P1/7K w - - 0 1',
    solution: ['Qh6+', 'Kg8', 'Qxh4'],
    hint: 'Nothing defends the h4 knight. A check from the h-file can hit it too.',
  },
  {
    id: 'fork-13',
    motifId: 'fork',
    fen: '8/n4kp1/p4b1p/8/8/1rP2QPP/1P4K1/8 w - - 0 1',
    solution: ['Qd5+', 'Ke7', 'Qxb3'],
    hint: 'The b3 rook is undefended. Find a central check on a diagonal that leads back to it.',
  },
  {
    id: 'fork-14',
    motifId: 'fork',
    fen: '8/3nk1p1/7p/4p3/1p2P3/r6P/6PK/4Q3 w - - 0 1',
    solution: ['Qxb4+', 'Ke6', 'Qxa3'],
    hint: 'Take a pawn with check, and look at what your queen attacks from there.',
  },
  {
    id: 'fork-15',
    motifId: 'fork',
    fen: '2k5/pp2r2p/6p1/8/1P5n/5P2/6P1/5Q1K w - - 0 1',
    solution: ['Qc4+', 'Kb8', 'Qxh4'],
    alternatives: [['Qc4+', 'Kb8', 'Qf4+', 'Ka8', 'Qxh4']],
    hint: 'The h4 knight is loose. A check on the fourth rank also runs all the way to it.',
  },
  {
    id: 'fork-16',
    motifId: 'fork',
    fen: '1kr5/p6p/2p2bp1/4p3/4P3/6P1/P4PK1/3Q4 w - - 0 1',
    solution: ['Qd6+', 'Ka8', 'Qxf6'],
    hint: 'Nothing guards the f6 bishop. Find a check on the sixth rank.',
  },
  {
    // Lichess puzzle hUL3N
    id: 'pin-1',
    motifId: 'pin',
    fen: '8/1p3k1p/3r2p1/2Qq1p2/1P2p3/6PP/4BP1K/8 w - - 0 43',
    solution: ['Bc4', 'Qxc4', 'Qxc4+'],
    hint: 'Black’s king and queen are on the same light diagonal. Put a defended piece between them.',
  },
  {
    // Lichess puzzle Zlwzu
    id: 'pin-2',
    motifId: 'pin',
    fen: '6rk/p3Q1p1/6r1/5b2/4p3/2B2qP1/PPP2P2/5RK1 w - - 3 28',
    solution: ['Qh4+', 'Rh6', 'Qxh6+'],
    hint: 'Black’s g7 pawn can’t move: your c3 bishop pins it to the king.',
  },
  {
    // Lichess puzzle xt1Bx
    id: 'pin-3',
    motifId: 'pin',
    fen: '2r5/p4pR1/4k1b1/3p3p/3B1R1P/r7/4KP2/8 w - - 4 29',
    solution: ['Rf6+', 'Kd7', 'Rfxg6'],
    hint: 'Drive the king onto the 7th rank, and the f7 pawn can no longer defend g6.',
  },
  {
    // Lichess puzzle fYZcS
    id: 'pin-4',
    motifId: 'pin',
    fen: '5k2/p3rppp/1b1Q4/3R4/4r1b1/P5K1/R1P2P1P/8 b - - 3 33',
    solution: ['Bc7', 'Qxc7', 'Rxc7'],
    hint: 'White’s queen and king share a dark diagonal. Step onto it with a defended piece.',
  },
  {
    // Lichess puzzle GVxOu
    id: 'pin-5',
    motifId: 'pin',
    fen: '2r5/5p1k/8/p5B1/2P5/5b2/P4P2/2R3K1 b - - 0 35',
    solution: ['Rg8', 'Rc3', 'Rxg5+'],
    hint: 'White’s g5 bishop and king are on the same file.',
  },
  {
    // Lichess puzzle 141wP
    id: 'skewer-1',
    motifId: 'skewer',
    fen: '7r/R4pp1/1p2k3/1B2p3/1P2n1n1/2r2N1p/P4PP1/5RK1 w - - 0 32',
    solution: ['Bd7+', 'Kf6', 'Bxg4'],
    hint: 'Black’s king and the g4 knight are on the same light diagonal.',
  },
  {
    // Lichess puzzle lecwb
    id: 'skewer-2',
    motifId: 'skewer',
    fen: '1r6/1P3r2/1R6/5k2/1R4p1/4p1K1/8/8 w - - 0 57',
    solution: ['Rf4+', 'Ke5', 'Rxf7'],
    hint: 'Black’s king and the f7 rook share a file.',
  },
  {
    // Lichess puzzle TxBaO
    id: 'skewer-3',
    motifId: 'skewer',
    fen: '2k5/pp4Q1/2p5/P1PpKP2/1P4P1/7q/8/8 b - - 5 57',
    solution: ['Qc3+', 'Kf4', 'Qxg7'],
    hint: 'White’s king stands on the diagonal between your queen and the g7 queen.',
  },
  {
    // Lichess puzzle Ipsq8
    id: 'skewer-4',
    motifId: 'skewer',
    fen: 'Q7/p2pk3/4p3/1P6/8/5KP1/P4P2/4q3 b - - 4 34',
    solution: ['Qh1+', 'Ke3', 'Qxa8'],
    hint: 'White’s king and queen both stand on the long light diagonal.',
  },
  {
    // Lichess puzzle 91ZxU
    id: 'skewer-5',
    motifId: 'skewer',
    fen: '8/8/6R1/4r3/p4kPP/2PK4/r7/3R4 b - - 0 36',
    solution: ['Rd5+', 'Kc4', 'Rxd1'],
    hint: 'White’s king and the d1 rook are lined up on one file.',
  },
  {
    // Lichess puzzle bVCod
    id: 'discovered-attack-1',
    motifId: 'discovered-attack',
    fen: '2r3k1/p4p2/3q2p1/8/3p2P1/P2Qr2P/1P6/3R1RK1 w - - 7 37',
    solution: ['Qxe3', 'dxe3', 'Rxd6'],
    hint: 'Black’s queen is on your rook’s file. Clear the file with a capture that has to be answered.',
  },
  {
    // Lichess puzzle Ikll5
    id: 'discovered-attack-2',
    motifId: 'discovered-attack',
    fen: '5rk1/p1r2ppp/1p2p1q1/8/3p1PP1/6Q1/PPP4R/1K4R1 w - - 3 23',
    solution: ['f5', 'exf5', 'Qxc7'],
    hint: 'Your g3 queen would hit c7 if the f4 pawn moved — with a threat of its own.',
  },
  {
    // Lichess puzzle KsWDZ
    id: 'discovered-attack-3',
    motifId: 'discovered-attack',
    fen: '2B5/2b2kpp/8/ppr5/8/1P2P2P/P4PP1/R5K1 b - - 0 24',
    solution: ['Be5', 'Rd1', 'Rxc8'],
    hint: 'Your c5 rook would attack the c8 bishop if your own bishop moved out of the way with a threat.',
  },
  {
    // Lichess puzzle uBw2i
    id: 'discovered-attack-4',
    motifId: 'discovered-attack',
    fen: '8/p4pk1/1b3p2/2q5/P7/1P1RBPPp/4P2P/R4K2 b - - 2 30',
    solution: ['Qe5', 'Rad1', 'Bxe3'],
    hint: 'Your queen blocks your bishop’s diagonal to e3. Move it with a threat of its own.',
  },
  {
    // Lichess puzzle fA1il
    id: 'discovered-attack-5',
    motifId: 'discovered-attack',
    fen: '1r1q2k1/6pp/3p1bn1/3Pp3/2P2p2/3Q1N1P/3B1PP1/R5K1 b - - 0 28',
    solution: ['e4', 'Qxe4', 'Bxa1'],
    hint: 'Your f6 bishop is aimed at a1, but your own e5 pawn is in the way.',
  },
  {
    // Lichess puzzle d1rFi
    id: 'discovered-check-1',
    motifId: 'discovered-check',
    fen: '8/3b1p2/pb2p1nk/1p1p3p/3P1N1P/P3BP1K/1P2B3/8 w - - 4 43',
    solution: ['Nxd5+', 'Kg7', 'Nxb6'],
    hint: 'Your e3 bishop is aimed at Black’s king, with your own knight in between.',
  },
  {
    // Lichess puzzle qjc7j
    id: 'discovered-check-2',
    motifId: 'discovered-check',
    fen: '4nr1k/p7/3P4/npP2bp1/5b1P/P1K5/1B3P2/3R2R1 w - - 0 33',
    solution: ['Kb4+', 'Kh7', 'Kxa5'],
    hint: 'Your b2 bishop points at h8 — and your own king is in the way.',
  },
  {
    // Lichess puzzle Mr0AH
    id: 'discovered-check-3',
    motifId: 'discovered-check',
    fen: '5rk1/1B3ppp/p2N4/2b2P2/3r1P1q/2Q5/2P3PP/1R3RK1 b - - 0 22',
    solution: ['Rc4+', 'Kh1', 'Rxc3'],
    hint: 'Your c5 bishop points at White’s king, behind your own rook.',
  },
  {
    // Lichess puzzle MlBfV
    id: 'discovered-check-4',
    motifId: 'discovered-check',
    fen: '8/Qp3kp1/2b1p3/8/2P5/5rP1/P3R1K1/8 b - - 0 37',
    solution: ['Ra3+', 'Kh3', 'Rxa7'],
    hint: 'Your c6 bishop is lined up on White’s king. Move the rook out of the way with a threat.',
  },
  {
    // Lichess puzzle uMmC4
    id: 'discovered-check-5',
    motifId: 'discovered-check',
    fen: '5r1k/p5bp/2Q3pq/4p3/4N3/2PP1B1b/PP4P1/R4N1K b - - 0 24',
    solution: ['Bd7+', 'Kg1', 'Bxc6'],
    hint: 'Your h6 queen looks down the h-file at White’s king. Your own bishop is in the way.',
  },
  {
    // Lichess puzzle acvFi
    id: 'double-check-1',
    motifId: 'double-check',
    fen: 'r5k1/2p3p1/p2b3p/1p1N4/4q3/1Q3r1P/PP1R1P2/2R2K2 w - - 0 31',
    solution: ['Nf6+', 'Kh8', 'Nxe4'],
    hint: 'Your b3 queen is lined up on Black’s king, behind your own knight.',
  },
  {
    // Lichess puzzle yncKn
    id: 'double-check-2',
    motifId: 'double-check',
    fen: 'r5k1/pp5p/r1q3p1/3N1n2/2Q5/1P6/P5PP/R6K w - - 3 26',
    solution: ['Ne7+', 'Kh8', 'Nxc6'],
    hint: 'Your c4 queen points at g8, and only your d5 knight stands in the way.',
  },
  {
    // Lichess puzzle UnfrE
    id: 'double-check-3',
    motifId: 'double-check',
    fen: 'r1b1k2N/2p5/p3p3/2qpP3/2Pn3p/3B3P/3Q2P1/R4RK1 b q - 0 22',
    solution: ['Nf3+', 'Kh1', 'Nxd2'],
    hint: 'Your c5 queen points at White’s king, with your own knight in between.',
  },
  {
    // Lichess puzzle hOSzW
    id: 'double-check-4',
    motifId: 'double-check',
    fen: '4r1k1/pp4pp/2p2p2/8/3P1q2/P1P2NnP/1P1Q2PK/3R4 b - - 7 27',
    solution: ['Nf1+', 'Kh1', 'Nxd2'],
    hint: 'Your queen and knight are lined up on White’s king. When the knight moves, both can give check.',
  },
  {
    // Lichess puzzle lwOeG
    id: 'double-check-5',
    motifId: 'double-check',
    fen: '6k1/5p2/p7/1pb5/3r2BB/5P2/PP6/4R1K1 b - - 0 32',
    solution: ['Rxg4+', 'Kf1', 'Rxh4'],
    hint: 'Your c5 bishop eyes g1 through your own rook.',
  },
  {
    // Lichess puzzle INXkm
    id: 'deflection-1',
    motifId: 'deflection',
    fen: '5rk1/ppp3p1/8/4P2p/3pQ3/1P1n3P/P1q3PN/5R1K w - - 0 28',
    solution: ['Qd5+', 'Kh7', 'Rxf8'],
    hint: 'Black’s f8 rook is guarded only by the king. A check can drive the king away.',
  },
  {
    // Lichess puzzle 6PqL8
    id: 'deflection-2',
    motifId: 'deflection',
    fen: '1r3rk1/p7/3Pb2Q/p1p1qp2/8/PP1B2P1/5R2/6K1 w - - 0 34',
    solution: ['Qg6+', 'Qg7', 'Qxe6+'],
    hint: 'Black’s queen is the only guard of the e6 bishop. Give a check it has to block.',
  },
  {
    // Lichess puzzle DWtI4
    id: 'deflection-3',
    motifId: 'deflection',
    fen: '6k1/p3bppp/3r4/2p5/4Q3/P1N1PqP1/1P3P1P/R1B3K1 b - - 0 22',
    solution: ['Rd1+', 'Nxd1', 'Qxe4'],
    hint: 'White’s queen is defended only by the c3 knight. Give the knight something else to do.',
  },
  {
    // Lichess puzzle usbgY
    id: 'deflection-4',
    motifId: 'deflection',
    fen: '4r3/p2k1ppp/2p5/2B5/8/2p5/P4PPP/3KR3 b - - 1 22',
    solution: ['c2+', 'Kxc2', 'Rxe1'],
    hint: 'The e1 rook is defended only by White’s king. A pawn check can drag it away.',
  },
  {
    // Lichess puzzle eYgM1
    id: 'deflection-5',
    motifId: 'deflection',
    fen: '8/kp4Q1/2n5/4P3/3p2K1/3q1NP1/8/8 b - - 0 47',
    solution: ['Qe4+', 'Kh3', 'Qxf3'],
    hint: 'The f3 knight is guarded only by White’s king. Check the king away from it.',
  },
  {
    id: 'deflection-6',
    motifId: 'deflection',
    fen: 'rnbqk1nr/pp2ppbp/6p1/4p3/2B5/2N2N2/PP3PPP/R1BQK2R w KQkq - 0 2',
    solution: ['Bxf7+', 'Kxf7', 'Qxd8'],
    hint: 'The d-file just opened. Black’s queen is guarded only by the king. Can a check pull it away?',
  },
  {
    // Lichess puzzle ATjKs
    id: 'decoy-1',
    motifId: 'decoy',
    fen: '8/6pk/p5rn/1p2P3/2p1Qr2/2P4q/PP4N1/3RR1K1 w - - 0 38',
    solution: ['Qxg6+', 'Kxg6', 'Nxf4+', 'Kf7', 'Nxh3'],
    hint: 'If Black’s king stood on g6, a knight jump to f4 would hit it and the queen at once.',
  },
  {
    // Lichess puzzle kllqV
    id: 'decoy-2',
    motifId: 'decoy',
    fen: '3r4/5N2/1Rn3pp/2k1pp2/4p1P1/7P/5P2/6K1 w - - 0 31',
    solution: ['Rxc6+', 'Kxc6', 'Nxd8+'],
    hint: 'The d8 rook is a knight’s jump from c6. Can you bring Black’s king there?',
  },
  {
    // Lichess puzzle MSCMc
    id: 'decoy-3',
    motifId: 'decoy',
    fen: '8/6bk/2nq3p/2N2p1P/5p2/2Q3N1/5P2/6K1 w - - 0 36',
    solution: ['Qxg7+', 'Kxg7', 'Nxf5+', 'Kf8', 'Nxd6'],
    hint: 'From f5 a knight hits g7 and d6. Get Black’s king onto g7 first.',
  },
  {
    // Lichess puzzle zLdRI
    id: 'decoy-4',
    motifId: 'decoy',
    fen: '2kr3r/pb3ppp/8/4p3/1N6/5P2/PPP2P1P/2KR1B1R b - - 0 14',
    solution: ['Rxd1+', 'Kxd1', 'Bxf3+', 'Ke1', 'Bxh1'],
    hint: 'After a trade on d1, White’s king and the h1 rook would share a diagonal through f3.',
  },
  {
    // Lichess puzzle pDhth
    id: 'decoy-5',
    motifId: 'decoy',
    fen: '7Q/pkpp4/1p4r1/4P3/2p5/4RKR1/PP1q4/8 b - - 5 34',
    solution: ['Rxg3+', 'Kxg3', 'Qxe3+'],
    hint: 'Lure White’s king onto g3, where it no longer guards the e3 rook.',
  },
  {
    id: 'decoy-6',
    motifId: 'decoy',
    fen: '8/8/4k3/7N/1P6/4q3/R7/7K w - - 0 1',
    solution: ['Re2', 'Qxe2', 'Nf4+', 'Kf7', 'Nxe2'],
    hint: 'Pin the queen with your rook. Where would your knight like it to be?',
  },
  {
    // Lichess puzzle snt9V
    id: 'removing-the-guard-1',
    motifId: 'removing-the-guard',
    fen: 'r5k1/6b1/1p4pp/p2b1pN1/2Bq3Q/8/PP4PP/R6K w - - 4 34',
    solution: ['Qxd4', 'Bxd4', 'Bxd5+'],
    hint: 'Black’s d5 bishop is defended only by the queen. Trade it off.',
  },
  {
    // Lichess puzzle lp4wV
    id: 'removing-the-guard-2',
    motifId: 'removing-the-guard',
    fen: '6k1/2p1rp1p/1p1pn1p1/1Q4q1/1PP5/P5NP/4RPP1/6K1 w - - 0 31',
    solution: ['Qxg5', 'Nxg5', 'Rxe7'],
    hint: 'The e7 rook’s only guard is Black’s queen.',
  },
  {
    // Lichess puzzle INSwD
    id: 'removing-the-guard-3',
    motifId: 'removing-the-guard',
    fen: '4r2k/1pNr2pp/4q3/4P3/2QP4/1P3R1P/P5P1/6K1 b - - 6 32',
    solution: ['Qxc4', 'bxc4', 'Rxc7'],
    hint: 'White’s c7 knight is protected only by the queen.',
  },
  {
    // Lichess puzzle 2yFfG
    id: 'removing-the-guard-4',
    motifId: 'removing-the-guard',
    fen: '5r2/3k3p/p1pp4/7b/4N1r1/P2P4/1PP2R2/2K1R3 b - - 1 26',
    solution: ['Rxe4', 'Rxe4', 'Rxf2'],
    hint: 'White’s f2 rook is guarded only by the e4 knight.',
  },
  {
    // Lichess puzzle anBZh
    id: 'removing-the-guard-5',
    motifId: 'removing-the-guard',
    fen: '5rr1/pp5k/2p4p/2P1qn2/1P3R2/P7/R1Q3NP/7K b - - 1 33',
    solution: ['Rxg2', 'Qxg2', 'Qxf4'],
    hint: 'The f4 rook leans on the g2 knight for protection.',
  },
  {
    // Lichess puzzle IXyqT
    id: 'zwischenzug-1',
    motifId: 'zwischenzug',
    fen: '8/p1p1kp2/5R2/2b5/P3b3/1P5P/3P2QP/7K b - - 0 32',
    solution: ['Bxg2+', 'Kxg2', 'Kxf6'],
    hint: 'White has just taken on f6, but your e4 bishop is under attack too. Use it first, with check.',
  },
  {
    // Lichess puzzle HheOM
    id: 'zwischenzug-2',
    motifId: 'zwischenzug',
    fen: '8/4p1kp/3p1np1/2pPp1B1/4q3/4Q2P/5PPK/8 w - - 0 32',
    solution: ['Bxf6+', 'Kxf6', 'Qxe4'],
    hint: 'If you take the queen at once, the f6 knight takes back. Can you deal with it first?',
  },
  {
    // Lichess puzzle 17z3E
    id: 'zwischenzug-3',
    motifId: 'zwischenzug',
    fen: '4r1k1/pb2R1pp/p2p1p2/3P4/2rB1P2/P5Q1/6PP/2R4K b - - 0 25',
    solution: ['Rxc1+', 'Bg1', 'Rxe7'],
    hint: 'White has just taken on e7, but your c4 rook is attacked as well. Move it with a gain of time.',
  },
  {
    // Lichess puzzle 9NZzR
    id: 'zwischenzug-4',
    motifId: 'zwischenzug',
    fen: '6k1/5p1p/3p2p1/2p5/8/1b1P1N1P/r1P1RPP1/6K1 w - - 0 30',
    solution: ['Re8+', 'Kg7', 'cxb3'],
    hint: 'Taking on b3 opens the second rank for Black’s rook. Get your own rook out of the way first.',
  },
  {
    // Lichess puzzle QhV3o
    id: 'zwischenzug-5',
    motifId: 'zwischenzug',
    fen: '4r1k1/pp1qbppp/1n3p2/1Q1p4/3P4/2r2N2/PPP2PPP/R4RK1 w - - 0 15',
    solution: ['Qxd7', 'Nxd7', 'bxc3'],
    hint: 'An in-between move need not be a check. What happens to your queen if you take on c3 at once?',
  },
  {
    // Lichess puzzle 6lVZR
    id: 'zwischenzug-6',
    motifId: 'zwischenzug',
    fen: '7k/1Rr1q2p/p1Q2pp1/P1N5/2pP4/2P3P1/5P1P/6K1 b - - 0 32',
    solution: ['Qe1+', 'Kg2', 'Rxc6'],
    hint: 'Your c7 rook shields your queen from White’s rook. Before it takes on c6, move the queen with check.',
  },
  {
    // Lichess puzzle 96YLO
    id: 'overloading-1',
    motifId: 'overloading',
    fen: '4k3/2QR3r/b3pp1p/1p4p1/8/1q4P1/5P1P/3R2K1 b - - 0 35',
    solution: ['Qxd1+', 'Rxd1', 'Rxc7'],
    hint: 'White’s d7 rook guards the queen on c7. Make it do another job.',
  },
  {
    // Lichess puzzle 6MuDt
    id: 'overloading-2',
    motifId: 'overloading',
    fen: '2k5/pppr3r/6p1/6P1/2R2BP1/PP1q2Q1/K4P2/8 w - - 0 35',
    solution: ['Rxc7+', 'Rxc7', 'Qxd3'],
    hint: 'The d7 rook guards both c7 and the black queen.',
  },
  {
    // Lichess puzzle 5KeKR
    id: 'overloading-3',
    motifId: 'overloading',
    fen: '2r1r1k1/p1p2ppp/1p1b3q/5R2/8/2P2N2/PP1Q1PPP/5RK1 b - - 6 19',
    solution: ['Bxh2+', 'Nxh2', 'Qxd2'],
    hint: 'The f3 knight is guarding two squares you would like to use.',
  },
  {
    // Lichess puzzle 4Q2Mj
    id: 'overloading-4',
    motifId: 'overloading',
    fen: 'r4rk1/3n1ppp/1bb1pq2/1B1p4/3P4/4PN2/2PN1PPP/RQ3RK1 b - - 0 15',
    solution: ['Rxa1', 'Qxa1', 'Bxb5'],
    hint: 'White’s queen guards both the a1 rook and the b5 bishop.',
  },
  {
    // Lichess puzzle 7ZAYg
    id: 'overloading-5',
    motifId: 'overloading',
    fen: 'r4rk1/1p1qnppp/p2b1n2/3P4/4BP2/7Q/PP1B2P1/2R1R2K w - - 3 21',
    solution: ['Bxh7+', 'Nxh7', 'Qxd7'],
    hint: 'The f6 knight guards both h7 and d7.',
  },
  {
    // Lichess puzzle B3TcN
    id: 'overloading-6',
    motifId: 'overloading',
    fen: '4r1k1/ppqn1p1p/2pb1pp1/8/3P1Bb1/2P2N2/PPBQ1PPP/4R1K1 b - - 1 18',
    solution: ['Rxe1+', 'Qxe1', 'Bxf4'],
    hint: 'White’s queen has to guard both e1 and f4.',
  },
  {
    // Lichess puzzle RmtLY
    id: 'interference-1',
    motifId: 'interference',
    fen: 'r3kb1r/pp2pppp/1q3n2/3Pnb2/3N4/1BN2P2/PP4PP/R1BQK2R b KQkq - 4 11',
    solution: ['Nd3+', 'Ke2', 'Qxd4'],
    hint: 'White’s queen guards d4 along the d-file. A check can block it.',
  },
  {
    // Lichess puzzle 5KBiP
    id: 'interference-2',
    motifId: 'interference',
    fen: 'r1b2rk1/ppp2ppp/8/2b3q1/2pBR3/2P5/PP3PPP/RN1Q2K1 w - - 1 12',
    solution: ['Re5', 'Qd8', 'Rxc5'],
    hint: 'The g5 queen guards the c5 bishop along the fifth rank.',
  },
  {
    // Lichess puzzle GFBW5
    id: 'interference-3',
    motifId: 'interference',
    fen: 'r1b3k1/pp5p/2p1prp1/3q4/3P4/2PB2Q1/PP3P1P/R3R1K1 b - - 3 23',
    solution: ['Rf3', 'Qg4', 'Rxd3'],
    hint: 'White’s queen guards d3 along the third rank.',
  },
  {
    // Lichess puzzle Btdnv
    id: 'interference-4',
    motifId: 'interference',
    fen: 'r2q2k1/pp2b1pp/4p1r1/3pB2Q/2p5/2P1P2P/PP3PP1/R4RK1 b - - 3 18',
    solution: ['Rg5', 'Qe2', 'Rxe5'],
    hint: 'The h5 queen protects the e5 bishop along the rank.',
  },
  {
    // Lichess puzzle 807ML
    id: 'interference-5',
    motifId: 'interference',
    fen: '3rr1k1/3b1ppp/3q1b2/1p2p3/1n6/1P2BN2/3N1PPP/2RQR1K1 w - - 0 27',
    solution: ['Bc5', 'Qb8', 'Bxb4'],
    hint: 'The d6 queen guards the b4 knight along a diagonal.',
  },
  {
    // Lichess puzzle qJeS5
    id: 'interference-6',
    motifId: 'interference',
    fen: 'r1bq1rk1/pp3pbp/3B2p1/2p4n/2B1P3/2N2P2/PPP3PP/R2Q1RK1 b - - 0 12',
    solution: ['Bd4+', 'Kh1', 'Qxd6'],
    hint: 'A bishop check can also cut the d-file.',
  },
  {
    // Lichess puzzle otfKR
    id: 'clearance-1',
    motifId: 'clearance',
    fen: 'r3k2r/1ppq1pp1/p2b1n2/4N2p/8/1P1P2P1/PB2PPKP/R2Q1R2 b kq - 0 16',
    solution: ['Bxe5', 'Bxe5', 'Qd5+', 'e4', 'Qxe5'],
    hint: 'Your queen would like to use the d-file.',
  },
  {
    // Lichess puzzle Ra8ds
    id: 'clearance-2',
    motifId: 'clearance',
    fen: 'r3k1nr/ppp1qppp/3pb3/b7/2BQP3/B1P5/P4PPP/RN3RK1 w kq - 2 11',
    solution: ['Bxe6', 'fxe6', 'Qa4+', 'Qd7', 'Qxa5'],
    hint: 'White’s queen wants to reach a4. Move the bishop, and make it count.',
  },
  {
    // Lichess puzzle A0nsM
    id: 'clearance-3',
    motifId: 'clearance',
    fen: '2r2r2/4ppkp/pq1p2p1/1p1P4/1P2PP2/n5PP/4R1BK/2RQ4 w - - 0 25',
    solution: ['Rxc8', 'Rxc8', 'Qa1+', 'Kg8', 'Qxa3'],
    hint: 'Your queen wants the first rank to itself.',
  },
  {
    // Lichess puzzle k5aS5
    id: 'clearance-4',
    motifId: 'clearance',
    fen: 'q4rk1/3R1p2/4pPp1/2p2n1p/1pP2Q1P/1P4P1/rB2RP2/6K1 b - - 0 32',
    solution: ['Rxb2', 'Rxb2', 'Qa1+', 'Kg2', 'Qxb2'],
    hint: 'Your queen in the corner is blocked by your own rook.',
  },
  {
    // Lichess puzzle o0CgQ
    id: 'clearance-5',
    motifId: 'clearance',
    fen: '8/q1p1nppk/5n1p/2b1N3/4P3/1pPP1QNP/rB3PP1/1R4K1 b - - 0 26',
    solution: ['Rxb2', 'Rxb2', 'Qa1+', 'Kh2', 'Qxb2'],
    hint: 'Open the a-file for your queen.',
  },
  {
    // Lichess puzzle LMiF0
    id: 'clearance-6',
    motifId: 'clearance',
    fen: '3r4/2R3p1/5pk1/4p1p1/p1B1P1P1/P3K1P1/5P2/1n6 w - - 6 39',
    solution: ['Bf7+', 'Kh7', 'Rc1', 'g6', 'Rxb1'],
    hint: 'Your c7 rook wants to travel down the c-file.',
  },
  {
    // Lichess puzzle 9gvPD
    id: 'x-ray-1',
    motifId: 'x-ray',
    fen: '2r4k/6p1/7p/p6q/8/3P2P1/1PrRQ2P/1K1R4 b - - 3 36',
    solution: ['Qxe2', 'Rxe2', 'Rxe2'],
    hint: 'Your c2 rook looks through the piece on d2.',
  },
  {
    // Lichess puzzle N2Yzp
    id: 'x-ray-2',
    motifId: 'x-ray',
    fen: '6k1/1r1rbp2/2R1p2p/2B3p1/1R1P4/4P1P1/5PKP/8 b - - 4 29',
    solution: ['Rxb4', 'Bxb4', 'Bxb4'],
    hint: 'Count your bishop on e7: it looks through c5.',
  },
  {
    // Lichess puzzle 5PtUu
    id: 'x-ray-3',
    motifId: 'x-ray',
    fen: '4r3/3b3k/7p/1p1PQ3/1Np1R2q/2P5/PP4P1/6K1 b - - 6 48',
    solution: ['Qxe4', 'Qxe4+', 'Rxe4'],
    hint: 'Your e8 rook stands behind White’s queen.',
  },
  {
    // Lichess puzzle 5tmAg
    id: 'x-ray-4',
    motifId: 'x-ray',
    fen: 'r5k1/p3Qp2/1p3q2/2p2rp1/8/P1P5/1P4P1/4RRK1 w - - 0 26',
    solution: ['Qxf6', 'Rxf6', 'Rxf6'],
    hint: 'Your f1 rook looks straight through the rook on f5.',
  },
  {
    // Lichess puzzle fzcR9
    id: 'x-ray-5',
    motifId: 'x-ray',
    fen: '3r2k1/7p/6p1/1q1rRp2/2QP1P2/2B3P1/5K2/8 w - - 10 45',
    solution: ['Qxb5', 'Rxb5', 'Rxb5'],
    hint: 'Your e5 rook sees through the rook on d5.',
  },
  {
    // Lichess puzzle 1kJK0
    id: 'x-ray-6',
    motifId: 'x-ray',
    fen: '8/2p1Q2p/p5pk/1p4q1/2nP3b/P7/1PP5/1K5R w - - 7 37',
    solution: ['Rxh4+', 'Qxh4', 'Qxh4+'],
    hint: 'Your queen looks through Black’s queen towards h4.',
  },
  {
    // Lichess puzzle kHWOH
    id: 'trapped-piece-1',
    motifId: 'trapped-piece',
    fen: 'q3r2k/2pQ2bp/p2p2p1/1p3n2/3P1P2/2P4P/PP1B2P1/R4RK1 b - - 5 20',
    solution: ['Re7', 'Qxe7', 'Nxe7'],
    hint: 'White’s queen on d7 has very few squares. Attack it.',
  },
  {
    // Lichess puzzle 6KQc6
    id: 'trapped-piece-2',
    motifId: 'trapped-piece',
    fen: 'r6r/1Qpkn1pq/p2p1p1p/8/4P3/3PB1R1/PPP3PP/5RK1 b - - 0 20',
    solution: ['Rhb8', 'Qxa8', 'Rxa8'],
    hint: 'The queen on b7 has gone too far.',
  },
  {
    // Lichess puzzle 9UmlI
    id: 'trapped-piece-3',
    motifId: 'trapped-piece',
    fen: 'rnQ2b1r/p1p1kppp/2q5/4p3/8/8/PP1P1PPP/RNB1R1K1 b - - 4 12',
    solution: ['Nd7', 'Qxa8', 'Qxa8'],
    hint: 'Shut the door behind the queen on b8.',
  },
  {
    // Lichess puzzle JqGpn
    id: 'trapped-piece-4',
    motifId: 'trapped-piece',
    fen: 'r3k2r/1p2nppp/p1n1p3/3pP3/8/Q4N2/1P2BPPP/1qB2RK1 w kq - 2 15',
    solution: ['Bd3', 'Qxd3', 'Qxd3'],
    hint: 'The queen on b1 cannot get out.',
  },
  {
    // Lichess puzzle 2Ohkb
    id: 'trapped-piece-5',
    motifId: 'trapped-piece',
    fen: 'r3kb1r/2pb1ppp/p1pp1n2/8/8/3PNQP1/PPP4q/RNB1KR2 w Qkq - 2 13',
    solution: ['Rh1', 'Qxh1+', 'Qxh1'],
    hint: 'The queen on h2 has no way back.',
  },
  {
    // Lichess puzzle I5Xv7
    id: 'trapped-piece-6',
    motifId: 'trapped-piece',
    fen: '8/pp2kp2/2pp4/P3p3/1P1PP1Rr/2PN1P1q/4K2b/3B3R w - - 3 38',
    solution: ['Nf2', 'Rxg4', 'Nxh3'],
    hint: 'Look at how few squares the h3 queen has.',
  },
  {
    // Lichess puzzle 47sue
    id: 'desperado-1',
    motifId: 'desperado',
    fen: 'rnbqkb1r/pp3ppp/2ppp3/4P1B1/3P3n/3B1N2/PPP2PPP/RN1QK2R b KQkq - 2 7',
    solution: ['Nxf3+', 'Qxf3', 'Qxg5'],
    hint: 'Your h4 knight is attacked. Sell it well.',
  },
  {
    // Lichess puzzle 7kXsr
    id: 'desperado-2',
    motifId: 'desperado',
    fen: 'r1b4r/1p2kpp1/p2Np3/3pPn1p/3q1Q2/8/PP3PPP/R3KB1R w KQ - 0 16',
    solution: ['Nxf5+', 'exf5', 'Qxd4'],
    hint: 'The d6 knight is lost. What can it do first?',
  },
  {
    // Lichess puzzle 5pi2H
    id: 'desperado-3',
    motifId: 'desperado',
    fen: 'r3brk1/6pn/4p1Bp/pp1pP3/2pP3q/P1P5/2PB1RPP/R1Q3K1 w - - 0 24',
    solution: ['Bxh7+', 'Kxh7', 'Rxf8'],
    hint: 'Your g6 bishop is attacked. Let it take something with check.',
  },
  {
    // Lichess puzzle 3J3z9
    id: 'desperado-4',
    motifId: 'desperado',
    fen: '6k1/5pp1/5r2/p1p2rRp/1pP2n2/1P2B1KP/P4P2/1R6 w - - 0 33',
    solution: ['Rxf5', 'Rxf5', 'Bxf4'],
    hint: 'Your g5 rook is attacked. Use it before you lose it.',
  },
  {
    // Lichess puzzle 1HxA6
    id: 'desperado-5',
    motifId: 'desperado',
    fen: '6r1/1pk5/p2p4/3Ppb2/2Pn4/1PK2P2/P2R2P1/6R1 b - - 0 38',
    solution: ['Nxf3', 'gxf3', 'Rxg1'],
    hint: 'Your d4 knight is attacked by the king. Take something first.',
  },
  {
    // Lichess puzzle 1q4El
    id: 'desperado-6',
    motifId: 'desperado',
    fen: 'r5k1/p6p/6p1/2N5/2p5/4nN1P/PRP1rRP1/6K1 b - - 4 23',
    solution: ['Rxf2', 'Kxf2', 'Nd1+', 'Ke2', 'Nxb2'],
    hint: 'Your e2 rook is under attack. Give it up for the most you can.',
  },
  {
    // Lichess puzzle TSrBE
    id: 'underpromotion-1',
    motifId: 'underpromotion',
    fen: '4K3/5P1q/4k3/3pB3/3P4/2P5/8/8 w - - 3 62',
    solution: ['f8=N+', 'Kf5', 'Nxh7'],
    hint: 'Which new piece would give check and attack the queen?',
  },
  {
    // Lichess puzzle ptSNM
    id: 'underpromotion-2',
    motifId: 'underpromotion',
    fen: '7k/3q4/2r1pP1p/7P/8/8/pQ6/K7 w - - 0 41',
    solution: ['f7+', 'Kh7', 'f8=N+', 'Kg8', 'Nxd7'],
    hint: 'Push with check first, then think about what to promote to.',
  },
  {
    // Lichess puzzle p1Nld
    id: 'underpromotion-3',
    motifId: 'underpromotion',
    fen: '8/p2P2k1/7p/6q1/8/3Q2P1/P3p1KP/8 b - - 1 45',
    solution: ['e1=N+', 'Kf1', 'Nxd3'],
    hint: 'A knight on e1 would hit two pieces.',
  },
  {
    // Lichess puzzle bpwcB
    id: 'underpromotion-4',
    motifId: 'underpromotion',
    fen: '3R4/6pk/1p5p/1P1B4/2Pq1p2/3np1P1/2Q4P/6K1 b - - 6 40',
    solution: ['e2+', 'Kg2', 'e1=N+', 'Kf1', 'Nxc2'],
    hint: 'Two checks in a row, the second from a brand new piece.',
  },
  {
    // Lichess puzzle slN7p
    id: 'underpromotion-5',
    motifId: 'underpromotion',
    fen: '3rr3/p2P1pkp/1pB2p2/1Pb1n3/5P2/8/P5PP/3R3K w - - 0 29',
    solution: ['dxe8=N+', 'Rxe8', 'Bxe8'],
    hint: 'Capture on the last rank, and choose your piece with care.',
  },
  {
    // Lichess puzzle ALBny
    id: 'underpromotion-6',
    motifId: 'underpromotion',
    fen: '5R2/1B6/6p1/2Q1p1k1/8/7P/5pPK/4q3 b - - 1 44',
    solution: ['Qg1+', 'Kg3', 'f1=N+', 'Rxf1', 'Qxc5'],
    hint: 'Check with the queen first, then promote.',
  },
  {
    // Lichess puzzle DTb5C
    id: 'perpetual-check-1',
    motifId: 'perpetual-check',
    fen: '6k1/p5p1/2Q2p1p/q4b2/3R3N/P5P1/1PP4P/4N1K1 b - - 0 34',
    solution: ['Qxe1+', 'Kg2', 'Qe2+', 'Kh1', 'Qe1+', 'Kg2', 'Qe2+'],
    hint: 'Take with check, then keep checking.',
  },
  {
    // Lichess puzzle 5On7j
    id: 'perpetual-check-2',
    motifId: 'perpetual-check',
    fen: '5rk1/4bp2/p3pnpQ/2p1B3/r7/3P1q1P/1PP2P1K/1R4R1 w - - 0 26',
    solution: ['Rxg6+', 'fxg6', 'Qxg6+', 'Kh8', 'Qh6+', 'Kg8', 'Qg6+'],
    hint: 'Give up the rook to strip the king of its cover.',
  },
  {
    // Lichess puzzle EOv4j
    id: 'perpetual-check-3',
    motifId: 'perpetual-check',
    fen: '8/1p4rk/1p6/4QR1p/5p1q/5P2/PPP3P1/5RK1 b - - 0 31',
    solution: ['Rxg2+', 'Kxg2', 'Qg3+', 'Kh1', 'Qh4+', 'Kg2', 'Qg3+'],
    hint: 'A rook sacrifice on g2 opens the king.',
  },
  {
    // Lichess puzzle ZK71B
    id: 'perpetual-check-4',
    motifId: 'perpetual-check',
    fen: '2r2r2/5pkp/p4n2/1pqp4/4pQ2/2P4P/PP3PP1/1K1R3R w - - 0 25',
    solution: ['Qg5+', 'Kh8', 'Qxf6+', 'Kg8', 'Qg5+', 'Kh8', 'Qf6+'],
    hint: 'Your queen can check from g5 and f6.',
  },
  {
    // Lichess puzzle xGJct
    id: 'perpetual-check-5',
    motifId: 'perpetual-check',
    fen: '6rk/1n2r3/p2p1p1p/1pp1pP1Q/1P2P3/2PPP2P/P7/2K5 w - - 0 29',
    solution: ['Qxh6+', 'Rh7', 'Qxf6+', 'Rgg7', 'Qf8+', 'Rg8', 'Qf6+'],
    hint: 'Black has two extra rooks, but the king is boxed in.',
  },
  {
    // Lichess puzzle oZuCM
    id: 'perpetual-check-6',
    motifId: 'perpetual-check',
    fen: '5rk1/p5p1/1p2p3/3pN3/P2P2Rp/2PQ3P/6PK/4qr2 w - - 1 31',
    solution: ['Rxg7+', 'Kh8', 'Rh7+', 'Kg8', 'Rg7+'],
    hint: 'Start on g7 and do not let the king rest.',
  },
];
