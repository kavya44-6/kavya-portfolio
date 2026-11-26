// Original SVG illustrations for each project — abstract technical compositions,
// not fake screenshots.

export function OriginXArt() {
  return (
    <svg viewBox="0 0 560 300" className="h-full w-full" role="img" aria-label="Abstract illustration of the OriginX video analysis pipeline">
      <defs>
        <linearGradient id="ox-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D2D22" />
          <stop offset="100%" stopColor="#061B14" />
        </linearGradient>
        <linearGradient id="ox-frame" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#50E3A4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00C982" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect width="560" height="300" fill="url(#ox-bg)" />

      {/* film strip of frames */}
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i} opacity={1 - i * 0.14}>
          <rect x={40 + i * 44} y={90 - i * 8} width="52" height="66" rx="6" fill="#0A241B" stroke="#50E3A4" strokeOpacity={0.35 - i * 0.05} />
          {/* face outline */}
          <circle cx={66 + i * 44} cy={114 - i * 8} r="14" fill="none" stroke="#00C982" strokeOpacity={0.5 - i * 0.07} />
          <line x1={52 + i * 44} y1={108 - i * 8} x2={80 + i * 44} y2={108 - i * 8} stroke="#00C982" strokeOpacity={0.3 - i * 0.05} />
        </g>
      ))}

      {/* attention heatmap blocks */}
      <g opacity="0.9">
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={330 + (i % 3) * 56} y={70 + Math.floor(i / 3) * 56} width="44" height="44" rx="6"
            fill="#00C982" opacity={0.12 + ((i * 7) % 5) * 0.12} />
        ))}
      </g>
      <text x="330" y="52" fill="#A3E6C5" fontSize="11" fontFamily="JetBrains Mono, monospace">attention map</text>

      {/* timeline */}
      <line x1="40" y1="230" x2="520" y2="230" stroke="#50E3A4" strokeOpacity="0.25" strokeWidth="1.5" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={44 + i * 34} y={230 - ((i * 13) % 40) - 8} width="18" height={((i * 13) % 40) + 8} rx="2" fill="#00C982" opacity={0.25 + ((i * 11) % 6) * 0.12} />
      ))}
      <text x="40" y="262" fill="#A5B9AD" fontSize="10" fontFamily="JetBrains Mono, monospace">temporal attention</text>

      {/* BiGRU arrows */}
      <path d="M 40 40 H 250" stroke="url(#ox-frame)" strokeWidth="2" strokeDasharray="4 6" />
      <path d="M 250 40 H 40" stroke="#00C982" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 6" />
      <text x="40" y="28" fill="#50E3A4" fontSize="11" fontFamily="JetBrains Mono, monospace">BiGRU ↔ bidirectional attention</text>
    </svg>
  );
}

export function NestIQArt() {
  return (
    <svg viewBox="0 0 560 300" className="h-full w-full" role="img" aria-label="Abstract illustration of the NestIQ platform architecture">
      <defs>
        <linearGradient id="nq-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D2D22" />
          <stop offset="100%" stopColor="#061B14" />
        </linearGradient>
      </defs>
      <rect width="560" height="300" fill="url(#nq-bg)" />

      {/* three-role nodes */}
      {[
        { x: 80, y: 70, label: 'OWNER' },
        { x: 80, y: 170, label: 'AGENT' },
        { x: 80, y: 240, label: 'CUSTOMER' },
      ].map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y - 16} width="96" height="34" rx="8" fill="#0A241B" stroke="#00C982" strokeOpacity="0.4" />
          <text x={n.x + 48} y={n.y + 5} textAnchor="middle" fill="#50E3A4" fontSize="10" fontFamily="JetBrains Mono, monospace">{n.label}</text>
        </g>
      ))}

      {/* spring boot core */}
      <g>
        <circle cx="310" cy="150" r="52" fill="#0A241B" stroke="#00C982" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="310" cy="150" r="62" fill="none" stroke="#50E3A4" strokeOpacity="0.2" strokeDasharray="3 8" className="animate-spin-slow" style={{ transformOrigin: '310px 150px' }} />
        <text x="310" y="146" textAnchor="middle" fill="#F0F7F2" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">SPRING</text>
        <text x="310" y="162" textAnchor="middle" fill="#50E3A4" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">BOOT</text>
      </g>

      {/* role connections */}
      <line x1="176" y1="70" x2="262" y2="122" stroke="#00C982" strokeOpacity="0.45" strokeDasharray="3 6" className="animate-dash-flow" />
      <line x1="176" y1="170" x2="258" y2="154" stroke="#00C982" strokeOpacity="0.45" strokeDasharray="3 6" className="animate-dash-flow" />
      <line x1="176" y1="240" x2="262" y2="180" stroke="#00C982" strokeOpacity="0.45" strokeDasharray="3 6" className="animate-dash-flow" />

      {/* mysql */}
      <g>
        <ellipse cx="490" cy="150" rx="30" ry="10" fill="#0A241B" stroke="#00C982" strokeOpacity="0.5" />
        <path d="M460 150 v40 a30 10 0 0 0 60 0 v-40" fill="#0A241B" stroke="#00C982" strokeOpacity="0.5" />
        <ellipse cx="490" cy="150" rx="30" ry="10" fill="none" stroke="#00C982" strokeOpacity="0.5" />
        <text x="490" y="122" textAnchor="middle" fill="#A3E6C5" fontSize="10" fontFamily="JetBrains Mono, monospace">MySQL</text>
      </g>
      <line x1="362" y1="150" x2="456" y2="150" stroke="#00C982" strokeOpacity="0.45" strokeDasharray="3 6" className="animate-dash-flow" />

      {/* AI chip */}
      <g>
        <rect x="280" y="16" width="60" height="26" rx="6" fill="#0A241B" stroke="#50E3A4" strokeOpacity="0.4" />
        <text x="310" y="33" textAnchor="middle" fill="#50E3A4" fontSize="9" fontFamily="JetBrains Mono, monospace">AI · JWT</text>
      </g>
      <line x1="310" y1="42" x2="310" y2="86" stroke="#50E3A4" strokeOpacity="0.4" strokeDasharray="3 6" className="animate-dash-flow" />
    </svg>
  );
}
