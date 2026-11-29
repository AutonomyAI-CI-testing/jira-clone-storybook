import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "AutonomyAI" }];

/**
 * The AutonomyAI mark from the supplied design, on a page of its own: a rounded
 * tile filled with the brand's orange gradient, a hairline ring, and the yellow
 * sun glyph inside it.
 *
 * The mark keeps the design's own fixed colours rather than the app's semantic
 * `--color-*` tokens, because those flip with the active theme and this is
 * another product's brand mark.
 */
export default function AutonomyIconRoute() {
  return (
    <main className="fixed inset-0 flex items-center justify-center bg-elevation-surface">
      <svg
        viewBox="0 0 30 30"
        role="img"
        aria-label="AutonomyAI"
        className="h-[clamp(96px,32vmin,320px)] w-[clamp(96px,32vmin,320px)] [filter:drop-shadow(0_6px_18px_rgba(242,87,48,0.25))]"
      >
        <defs>
          <linearGradient
            id="autonomy-mark"
            x1="0.25"
            y1="0.07"
            x2="0.75"
            y2="0.93"
          >
            <stop offset="0" stopColor="#f25730" />
            <stop offset="1" stopColor="#ffb199" />
          </linearGradient>
        </defs>
        <rect width="30" height="30" rx="8" fill="url(#autonomy-mark)" />
        <rect
          x="0.5"
          y="0.5"
          width="29"
          height="29"
          rx="7.5"
          fill="none"
          stroke="rgba(242, 87, 48, 0.35)"
        />
        {/* the design's 16px glyph in a 30px tile: 7px inset, 16/24 scale */}
        <g
          transform="translate(7 7) scale(0.6667)"
          fill="none"
          stroke="#ffd84d"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5L19 19M19 5l-2.5 2.5M7.5 16.5L5 19" />
          <circle cx="12" cy="12" r="3.4" />
        </g>
      </svg>
    </main>
  );
}
