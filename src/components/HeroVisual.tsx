import { useId } from 'react';

// Original animated SVG representing Kavya's breadth across Software Engineering,
// AI/ML, Cloud, and Problem Solving — pure vector, no fake benchmarks or test passes.
export function HeroVisual() {
  const uid = useId().replace(/:/g, '');

  const nodes = [
    { x: 200, y: 88, r: 7, label: 'AI / ML' },
    { x: 82, y: 168, r: 5.5, label: 'React' },
    { x: 300, y: 152, r: 6, label: 'Spring Boot' },
    { x: 162, y: 274, r: 8, label: 'PyTorch' },
    { x: 58, y: 342, r: 5, label: 'Python' },
    { x: 256, y: 376, r: 5.5, label: 'AWS' },
    { x: 336, y: 296, r: 5, label: 'ViT' },
    { x: 120, y: 452, r: 6, label: 'SQL' },
    { x: 298, y: 492, r: 5.5, label: 'DSA' },
    { x: 74, y: 248, r: 3.5 },
    { x: 238, y: 214, r: 3.5 },
  ];

  const edges: [number, number][] = [
    [0, 1], [0, 2], [0, 10], [1, 3], [2, 3], [2, 6], [3, 4], [3, 5], [3, 7],
    [5, 8], [6, 8], [7, 8], [1, 9], [9, 4], [10, 5],
  ];

  return (
    <div className="relative w-full max-w-[520px] mx-auto lg:mx-0" aria-hidden="true">
      <div className="absolute -inset-8 rounded-full bg-emerald2-500/10 blur-3xl" />
      <svg viewBox="0 0 400 560" className="relative w-full h-auto" role="img">
        <defs>
          <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00C982" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00C982" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`edge-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#50E3A4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00C982" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id={`scan-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#50E3A4" stopOpacity="0" />
            <stop offset="50%" stopColor="#50E3A4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#50E3A4" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* grid */}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 62 + 20} x2="400" y2={i * 62 + 20} stroke="#50E3A4" strokeOpacity="0.05" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`v${i}`} x1={i * 62 + 20} y1="0" x2={i * 62 + 20} y2="560" stroke="#50E3A4" strokeOpacity="0.05" />
        ))}

        {/* center glow */}
        <circle cx="180" cy="280" r="170" fill={`url(#glow-${uid})`} />

        {/* scanning line */}
        <rect x="0" y="0" width="400" height="26" fill={`url(#scan-${uid})`} className="animate-scan-line" />

        {/* edges with flowing dashes */}
        {edges.map(([a, b], i) => {
          const na = nodes[a];
          const nb = nodes[b];
          return (
            <line
              key={`e${i}`}
              x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
              stroke={`url(#edge-${uid})`}
              strokeWidth="1.2"
              strokeDasharray="3 9"
              className="animate-dash-flow"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          );
        })}

        {/* nodes */}
        {nodes.map((n, i) => (
          <g key={`n${i}`}>
            <circle cx={n.x} cy={n.y} r={n.r + 8} fill="#00C982" opacity="0.08">
              <animate attributeName="opacity" values="0.04;0.16;0.04" dur={`${3 + (i % 4)}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={n.x} cy={n.y} r={n.r} fill="#0A241B" stroke="#00C982" strokeWidth="1.5" />
            <circle cx={n.x} cy={n.y} r={n.r - 3.5} fill="#50E3A4">
              <animate attributeName="opacity" values="0.5;1;0.5" dur={`${2.5 + (i % 3)}s`} repeatCount="indefinite" />
            </circle>
            {n.label && (
              <text
                x={n.x + n.r + 7}
                y={n.y + 3.5}
                fill="#A3E6C5"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                opacity="0.85"
              >
                {n.label}
              </text>
            )}
          </g>
        ))}

        {/* engineering focus snippet card */}
        <g className="animate-float-slow">
          <rect x="218" y="402" rx="8" width="164" height="76" fill="#0A241B" stroke="#50E3A4" strokeOpacity="0.25" />
          <circle cx="232" cy="416" r="3" fill="#00C982" />
          <circle cx="242" cy="416" r="3" fill="#50E3A4" opacity="0.6" />
          <circle cx="252" cy="416" r="3" fill="#A3E6C5" opacity="0.4" />
          <text x="228" y="438" fill="#A3E6C5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">build(ideas)</text>
          <text x="228" y="452" fill="#A3E6C5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">  .across([&apos;App&apos;, &apos;AI&apos;])</text>
          <text x="228" y="468" fill="#50E3A4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            &gt; explore · learn<tspan className="animate-blink">_</tspan>
          </text>
        </g>

        {/* breadth indicator chip */}
        <g className="animate-float-slow" style={{ animationDelay: '1.4s' }}>
          <rect x="20" y="46" rx="8" width="150" height="46" fill="#0A241B" stroke="#50E3A4" strokeOpacity="0.25" />
          <text x="32" y="65" fill="#A5B9AD" fontSize="8" fontFamily="JetBrains Mono, monospace">learning domains</text>
          <text x="32" y="81" fill="#50E3A4" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Full-Stack · AI · Cloud
          </text>
        </g>

        {/* orbiting ring */}
        <circle cx="180" cy="280" r="130" fill="none" stroke="#00C982" strokeOpacity="0.12" strokeDasharray="2 12" className="animate-spin-slow" style={{ transformOrigin: '180px 280px' }} />
      </svg>
    </div>
  );
}
