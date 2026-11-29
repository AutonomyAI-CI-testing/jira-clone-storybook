import type { MetaFunction } from "react-router";

const HEADLINE = "Let's Find Your Ideal Space";
const SUBTITLE = "Discover residential and commercial properties tailored to your needs";

export const meta: MetaFunction = () => [
  { title: "SuddenlySpaces" },
  { name: "description", content: SUBTITLE },
];

/**
 * The supplied design's hero text block on its own page: the SuddenlySpaces
 * headline over its subtitle, in the design's fixed black on white.
 *
 * The sizes are the design's own at full width (64px / 26px) and step down on a
 * narrow window; the leading and the 12px gap between the two lines reproduce the
 * design's 50px baseline-to-baseline. Both colours are literal so the page reads
 * the same in every app theme.
 */
export default function FindYourIdealSpaceRoute() {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-4">
      <div className="text-center">
        <h1 className="font-[Montserrat,sans-serif] text-[clamp(1.75rem,6vw,4rem)] font-bold leading-[1.05] text-black">
          {HEADLINE}
        </h1>
        <p className="mt-3 font-[Montserrat,sans-serif] text-[clamp(1rem,2.44vw,1.625rem)] leading-[1.538] text-black">
          {SUBTITLE}
        </p>
      </div>
    </main>
  );
}
