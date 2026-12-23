import React from 'react'

const BASE = <path d="M11 39h23v-4H11z" />

// Pieces drawn for this site, on a 45 x 45 grid.
const PIECES: Record<string, React.ReactNode> = {
  p: <><path d="M13 39h19c0-7-6-8-6.5-15h-6C19 31 13 32 13 39z" /><circle cx="22.5" cy="17.5" r="6.5" /></>,
  r: <><path d="M11 9h5v4h4V9h5v4h4V9h5v9l-4 3v11l3 3H12l3-3V21l-4-3z" />{BASE}</>,
  n: <><path d="M14 35c0-9 8-11 8-17-4 4-7 3-9 6l-4-3c1-6 5-10 9-12l1-4 4 3c9 2 12 11 11 27z" />{BASE}</>,
  b: <><circle cx="22.5" cy="8" r="2.8" /><path d="M22.5 10.5c7 5 9 10 8 14-.6 2.5-3 4-3 4l2 6.500h-14l2-6.500s-2.400-1.500-3-4c-1-4 1-9 8-14z" />{BASE}</>,
  q: <><path d="M9 14l6 10 1-14 6.500 13L29 10l1 14 6-10-4 21H13z" /><circle cx="9" cy="12.5" r="2.5" /><circle cx="16" cy="8.5" r="2.5" /><circle cx="29" cy="8.5" r="2.5" /><circle cx="36" cy="12.5" r="2.5" />{BASE}</>,
  k: <><path d="M21 4h3v3.500h3.500v3H24V15h-3v-4.500h-3.500v-3H21z" /><path d="M22.500 15c4 0 4 4 4 6 4-4 11-1.500 9.500 4-1 4-4 6-4 10H13c0-4-3-6-4-10-1.500-5.500 5.500-8 9.500-4 0-2 0-6 4-6z" />{BASE}</>,
}

// Column and row of a square, seen from Black's side.
const place = (square: string) => [104 - square.charCodeAt(0), Number(square[1]) - 1]

function Arrow({ move, color }: { move: string; color: string }) {
  const [x1, y1] = place(move.slice(0, 2))
  const [x2, y2] = place(move.slice(2))
  const length = Math.hypot(x2 - x1, y2 - y1)
  const u = (x2 - x1) / length
  const v = (y2 - y1) / length
  const tip = [x2 + 0.5 - u * 0.12, y2 + 0.5 - v * 0.12]
  const neck = [tip[0] - u * 0.42, tip[1] - v * 0.42]
  return (
    <g opacity="0.92">
      <path d={`M${x1 + 0.5 + u * 0.3} ${y1 + 0.5 + v * 0.3}L${neck.join(' ')}`} stroke={color} strokeWidth="0.17" />
      <path fill={color} d={`M${tip.join(' ')}L${neck[0] - v * 0.26} ${neck[1] + u * 0.26}L${neck[0] + v * 0.26} ${neck[1] - u * 0.26}z`} />
    </g>
  )
}

/** Chess position seen from Black's side, with the best move in green and the move played in red. */
export default function ChessBoard({ fen, played, best, label }: { fen: string; played: string; best: string; label: string }) {
  const pieces: { type: string; x: number; y: number }[] = []
  fen.split('/').forEach((row, i) => {
    let file = 0
    for (const c of Array.from(row)) {
      if (Number(c)) { file += Number(c); continue }
      pieces.push({ type: c, x: 7 - file, y: 7 - i })
      file++
    }
  })
  return (
    <svg viewBox="0 0 8 8" role="img" aria-label={label} style={{ width: '100%', height: '100%', display: 'block' }}>
      <rect width="8" height="8" fill="#c9d1df" />
      {Array.from({ length: 64 }, (_, i) => [i % 8, Math.floor(i / 8)]).filter(([x, y]) => (x + y) % 2).map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" fill="#5d6f8f" />
      ))}
      {pieces.map(({ type, x, y }) => {
        const white = type < 'a'
        return (
          <g
            key={`${x}${y}`}
            transform={`translate(${x + 0.04} ${y + 0.03}) scale(0.02045)`}
            fill={white ? '#fff' : '#121826'}
            stroke={white ? '#121826' : '#d7dde9'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          >
            {PIECES[type.toLowerCase()]}
          </g>
        )
      })}
      <Arrow move={best} color="#0b7a5e" />
      <Arrow move={played} color="#c8392a" />
    </svg>
  )
}
