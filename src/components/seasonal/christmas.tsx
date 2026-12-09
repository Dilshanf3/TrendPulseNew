/**
 * Christmas decorations. Pure CSS (no client JavaScript); purely decorative, so hidden from
 * screen readers, never clickable, and the motion stops for shoppers who prefer reduced motion.
 */

/** Deterministic pseudo-random numbers so server and client render the same flakes. */
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
};

const FLAKES = Array.from({ length: 26 }, (_, i) => ({
  left: rand(i, 1) * 100,
  size: 9 + rand(i, 2) * 10,
  duration: 11 + rand(i, 3) * 12,
  delay: -rand(i, 4) * 20,
  drift: (rand(i, 5) - 0.5) * 80,
  opacity: 0.35 + rand(i, 6) * 0.45,
  gold: rand(i, 7) > 0.6,
}));

export function Snowfall() {
  return (
    <div aria-hidden className="seasonal-snow pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="seasonal-flake"
          style={
            {
              left: `${f.left}%`,
              fontSize: `${f.size}px`,
              opacity: f.opacity,
              color: f.gold ? "var(--accent)" : "#9fb1c6",
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        >
          {"❄︎"}
        </span>
      ))}
    </div>
  );
}

const ORNAMENTS = [
  { cx: 96, cy: 74, r: 4.5, c: "#d64545" },
  { cx: 126, cy: 82, r: 4, c: "#e3b341" },
  { cx: 82, cy: 116, r: 5, c: "#3b82c4" },
  { cx: 112, cy: 108, r: 4, c: "#d64545" },
  { cx: 140, cy: 122, r: 5, c: "#e3b341" },
  { cx: 66, cy: 162, r: 5, c: "#e3b341" },
  { cx: 96, cy: 152, r: 4.5, c: "#d64545" },
  { cx: 128, cy: 160, r: 5, c: "#3b82c4" },
  { cx: 156, cy: 166, r: 4.5, c: "#d64545" },
];

/** Decorative Christmas tree with twinkling ornaments, a glowing star and hopping gifts. */
export function ChristmasTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 240" aria-hidden className={className} role="presentation">
      <defs>
        <linearGradient id="xmas-tree" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a7d52" />
          <stop offset="1" stopColor="#14492f" />
        </linearGradient>
        <radialGradient id="xmas-glow">
          <stop offset="0" stopColor="#f7d88a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f7d88a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="110" cy="232" rx="96" ry="6" fill="#1c1a17" opacity="0.08" />

      {/* tree */}
      <rect x="100" y="176" width="20" height="26" rx="2" fill="#6b4423" />
      <polygon points="110,96 38,182 182,182" fill="url(#xmas-tree)" />
      <polygon points="110,62 52,136 168,136" fill="url(#xmas-tree)" />
      <polygon points="110,30 68,92 152,92" fill="url(#xmas-tree)" />

      {/* garland */}
      <g fill="none" stroke="#e3b341" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
        <path d="M76 84 Q 110 100 146 80" />
        <path d="M62 128 Q 110 148 160 124" />
        <path d="M48 172 Q 110 194 174 168" />
      </g>

      {/* ornaments */}
      {ORNAMENTS.map((o, i) => (
        <circle key={i} cx={o.cx} cy={o.cy} r={o.r} fill={o.c} className="seasonal-ornament" style={{ animationDelay: `${(i % 5) * 0.45}s` }} />
      ))}

      {/* star */}
      <circle cx="110" cy="26" r="20" fill="url(#xmas-glow)" className="seasonal-star-glow" />
      <path
        className="seasonal-star"
        d="M110 12 L114.1 21.6 L124.5 22.4 L116.6 29.2 L119 39.4 L110 34 L101 39.4 L103.4 29.2 L95.5 22.4 L105.9 21.6 Z"
        fill="#e3b341"
        stroke="#c8952a"
        strokeWidth="0.8"
      />

      {/* gifts */}
      <g className="seasonal-gift" style={{ animationDelay: "0s" }}>
        <rect x="26" y="192" width="46" height="38" rx="3" fill="#a8232b" />
        <rect x="46" y="192" width="6" height="38" fill="#e3b341" />
        <rect x="26" y="206" width="46" height="6" fill="#e3b341" />
        <ellipse cx="44" cy="190" rx="8" ry="4.5" fill="none" stroke="#e3b341" strokeWidth="3" transform="rotate(-20 44 190)" />
        <ellipse cx="55" cy="190" rx="8" ry="4.5" fill="none" stroke="#e3b341" strokeWidth="3" transform="rotate(20 55 190)" />
      </g>
      <g className="seasonal-gift" style={{ animationDelay: "0.9s" }}>
        <rect x="150" y="200" width="40" height="30" rx="3" fill="#d9a73a" />
        <rect x="167" y="200" width="6" height="30" fill="#a8232b" />
        <rect x="150" y="212" width="40" height="5" fill="#a8232b" />
        <ellipse cx="166" cy="198" rx="7" ry="4" fill="none" stroke="#a8232b" strokeWidth="2.6" transform="rotate(-20 166 198)" />
        <ellipse cx="175" cy="198" rx="7" ry="4" fill="none" stroke="#a8232b" strokeWidth="2.6" transform="rotate(20 175 198)" />
      </g>
      <g className="seasonal-gift" style={{ animationDelay: "1.8s" }}>
        <rect x="120" y="210" width="28" height="20" rx="2.5" fill="#2f8f5b" />
        <rect x="131.5" y="210" width="5" height="20" fill="#fbfaf7" />
        <rect x="120" y="218" width="28" height="4" fill="#fbfaf7" />
      </g>
    </svg>
  );
}

const BULB_COLORS = ["#d64545", "#2f9e5b", "#e3b341", "#3b82c4"];

/** A string of twinkling fairy lights that hangs from the bottom edge of the header. */
export function ChristmasLights() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full z-10 h-4 overflow-hidden">
      <div className="absolute inset-x-0 top-[2px] h-px bg-foreground/20" />
      <div className="flex justify-between px-[1.25%]">
        {Array.from({ length: 40 }, (_, i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length];
          return (
            <span
              key={i}
              className={`seasonal-bulb mt-[3px] h-2 w-1.5 rounded-b-full ${i % 2 ? "hidden sm:block" : "block"}`}
              style={{ backgroundColor: color, color, animationDelay: `${(i % 7) * 0.35}s` }}
            />
          );
        })}
      </div>
    </div>
  );
}
