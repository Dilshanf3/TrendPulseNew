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
