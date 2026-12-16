/** Mate-in-one puzzles. Every one is checked by a test: at least one legal move must give checkmate. */
export interface Puzzle { id: string; fen: string }
export const puzzles: Puzzle[] = [
  { id: 'p1', fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1' },
  { id: 'p2', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4' },
  { id: 'p3', fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1' },
  { id: 'p4', fen: 'k7/8/1K6/8/8/8/8/7R w - - 0 1' },
  { id: 'p5', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1' },
  { id: 'p6', fen: '8/8/8/8/8/6k1/5q2/7K b - - 0 1' },
  { id: 'p7', fen: 'r5k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1' },
  { id: 'p8', fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1' },
  { id: 'p9', fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2' },
  { id: 'p10', fen: '6k1/R7/8/8/8/8/8/1R4K1 w - - 0 1' },
  { id: 'p11', fen: '4k3/R7/4K3/8/8/8/8/8 w - - 0 1' },
]
