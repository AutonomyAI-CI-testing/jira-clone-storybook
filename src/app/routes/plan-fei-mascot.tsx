import type { MetaFunction } from "react-router";
import cx from "classix";

export const meta: MetaFunction = () => {
  return [{ title: "Plan fei" }];
};

type OrnamentShape = "star" | "moon" | "sparkle";

type Ornament = {
  id: string;
  shape: OrnamentShape;
  /** Where the mark sits, as a share of the page — the points clicked in the recording. */
  x: number;
  y: number;
  className: string;
};

/** The seven points clicked in the recording, at its 1440x900 viewport. */
const ORNAMENTS: Ornament[] = [
  { id: "a", shape: "star", x: 67.1, y: 17.1, className: "h-9 w-9 -rotate-12" },
  {
    id: "b",
    shape: "sparkle",
    x: 64,
    y: 20.4,
    className: "h-6 w-6 opacity-70",
  },
  { id: "c", shape: "moon", x: 70.9, y: 22.6, className: "h-7 w-7 rotate-12" },
  { id: "d", shape: "star", x: 24.2, y: 66.7, className: "h-8 w-8 rotate-6" },
  {
    id: "e",
    shape: "moon",
    x: 26.7,
    y: 53.4,
    className: "h-6 w-6 -rotate-12 opacity-70",
  },
  {
    id: "f",
    shape: "star",
    x: 62.8,
    y: 65.3,
    className: "h-10 w-10 rotate-12",
  },
  {
    id: "g",
    shape: "sparkle",
    x: 65.6,
    y: 51.9,
    className: "h-6 w-6 rotate-45",
  },
];

const ORNAMENT_PATHS: Record<OrnamentShape, string> = {
  star: "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
  moon: "M9 2c-1.05 0-2.05.16-3 .46 4.06 1.27 7 5.06 7 9.54 0 4.48-2.94 8.27-7 9.54.95.3 1.95.46 3 .46 5.52 0 10-4.48 10-10S14.52 2 9 2z",
  sparkle:
    "M12 2c.7 4.5 3.5 7.3 8 8-4.5.7-7.3 3.5-8 8-.7-4.5-3.5-7.3-8-8 4.5-.7 7.3-3.5 8-8z",
};

export default function PlanFeiMascotRoute() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-elevation-surface text-font">
      <h1 className="translate-y-[0.05em] px-4 pt-[7vh] text-center font-primary-black text-[min(8rem,16vw,20vh)] leading-none">
        Plna fei
      </h1>
      <img
        src="/images/plan-fei-mascot/mascot.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[min(72vh,117vw)] w-auto max-w-full translate-y-[6.4%] object-contain object-bottom"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {ORNAMENTS.map((ornament) => (
          <svg
            key={ornament.id}
            viewBox="0 0 24 24"
            style={{ left: `${ornament.x}%`, top: `${ornament.y}%` }}
            className={cx(
              "absolute -translate-x-1/2 -translate-y-1/2 text-icon-accent-yellow",
              ornament.className
            )}
          >
            <path d={ORNAMENT_PATHS[ornament.shape]} fill="currentColor" />
          </svg>
        ))}
      </div>
    </main>
  );
}
