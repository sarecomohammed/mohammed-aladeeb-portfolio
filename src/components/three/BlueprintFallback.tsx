import { SCENE_COLORS } from "./colors";

/** High-aesthetic CSS/SVG fallback when WebGL is unavailable. */
export function BlueprintFallback() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: SCENE_COLORS.canvas }}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="bp-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="rgba(56,189,248,0.12)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="bp-glow" cx="70%" cy="45%" r="50%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.25)" />
            <stop offset="50%" stopColor="rgba(229,72,77,0.08)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#bp-grid)" />
        <rect width="100%" height="100%" fill="url(#bp-glow)" />
        <circle
          cx="72%"
          cy="42%"
          r="120"
          fill="none"
          stroke="rgba(56,189,248,0.35)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <circle
          cx="72%"
          cy="42%"
          r="80"
          fill="none"
          stroke="rgba(229,72,77,0.4)"
          strokeWidth="1"
        />
        <circle
          cx="72%"
          cy="42%"
          r="40"
          fill="none"
          stroke="rgba(245,165,36,0.45)"
          strokeWidth="1"
        />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 72 + Math.cos(rad) * 14;
          const y = 42 + Math.sin(rad) * 18;
          return (
            <circle
              key={deg}
              cx={`${x}%`}
              cy={`${y}%`}
              r="4"
              fill={deg % 120 === 0 ? "#E5484D" : "#38BDF8"}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/40 via-transparent to-[#070B14]/80" />
    </div>
  );
}
