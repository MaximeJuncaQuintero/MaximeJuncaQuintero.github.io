import ChessBoard from './ChessBoard'

/** Same look as the KnowLedger thumbnail: dark ground, fine grid, white title. */
export default function HubChessThumbnail() {
  const font = 'ui-sans-serif, system-ui, -apple-system, sans-serif'
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }} role="img" aria-label="Hub Chess">
      <defs>
        <linearGradient id="hc-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#030303" />
          <stop offset="52%" stopColor="#0b0b0b" />
          <stop offset="100%" stopColor="#141414" />
        </linearGradient>
        <pattern id="hc-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V36" fill="none" stroke="#27272a" opacity="0.45" />
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="url(#hc-bg)" />
      <rect width="1200" height="630" fill="url(#hc-grid)" />
      <svg x="650" y="125" width="380" height="380">
        <ChessBoard fen="rnb2rk1/ppppqppp/5n2/1N4B1/1b2P3/2N5/PPPQ1PPP/R3KB1R" played="f6e4" best="d7d5" label="" />
      </svg>
      <rect x="170" y="213" width="4" height="196" rx="2" fill="#cbd5e1" />
      <text x="190" y="240" fontFamily={font} fontSize="14" fontWeight="700" fill="#e5e7eb" letterSpacing="2">AI AGENT, CHECKED BY CODE</text>
      <text x="190" y="312" fontFamily={font} fontSize="66" fontWeight="800" fill="#fafafa">Hub Chess</text>
      <text x="190" y="364" fontFamily={font} fontSize="20" fontWeight="500" fill="#a1a1aa">A chess coach that has to back up its claims</text>
      <text x="190" y="402" fontFamily={font} fontSize="16" fill="#a1a1aa">Stockfish · guardrails · automated evaluation</text>
    </svg>
  )
}
