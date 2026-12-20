/**
 * TestCard — a one-off smoke test of the Figma → component path.
 *
 * It reproduces the attached "UI magician Agent" frame and is deliberately
 * self-contained: no props, no state, no data, and nothing in the app imports
 * it. Because of that it uses the frame's own literal colours instead of the
 * app's semantic tokens — this palette (near-black panel, rust buttons) has no
 * equivalent in the theme layer.
 */

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearGlyph className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUpGlyph width={8} height={5} className="text-[#8b9291]" />
      <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[75px] flex items-center gap-[9px]">
      <ChevronUpGlyph width={12} height={8} className="text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <LabelRow label="Personal Access Token" className="mt-[28px]" />
    <input
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-2 h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
    />

    <LabelRow label="Design URL" className="mt-[11px]" />
    <input
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[9px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
    />

    <div className="mt-[21px] flex gap-[17px] pl-6">
      <TestButton>Awesome</TestButton>
      <TestButton>Prepare</TestButton>
    </div>

    <p className="mt-[46px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

const LabelRow = ({
  label,
  className,
}: {
  label: string;
  className?: string;
}): JSX.Element => (
  <div className={`flex items-center gap-[9px] ${className ?? ""}`}>
    <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">{label}</span>
    <InfoGlyph className="text-[#a4a4a3]" />
  </div>
);

const TestButton = ({ children }: { children: string }): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
  >
    {children}
  </button>
);

const GearGlyph = ({ className }: GlyphProps): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className ?? ""}`}
  >
    <circle cx="7" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
    {GEAR_TEETH.map(([x1, y1, x2, y2]) => (
      <line
        key={`${x1}-${y1}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

const ChevronUpGlyph = ({
  width,
  height,
  className,
}: GlyphProps & { width: number; height: number }): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className ?? ""}`}
  >
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoGlyph = ({ className }: GlyphProps): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className ?? ""}`}
  >
    <circle cx="7.5" cy="7.5" r="7" stroke="currentColor" />
    <circle cx="7.5" cy="4.4" r="0.9" fill="currentColor" />
    <path d="M7.5 6.8V11" stroke="currentColor" strokeLinecap="round" />
  </svg>
);

/** Eight gear teeth, as inner→outer line pairs around the 14×16 viewBox. */
const GEAR_TEETH: [number, number, number, number][] = [
  [11.5, 8, 13.5, 8],
  [10.18, 4.82, 11.6, 3.4],
  [7, 3.5, 7, 1.5],
  [3.82, 4.82, 2.4, 3.4],
  [2.5, 8, 0.5, 8],
  [3.82, 11.18, 2.4, 12.6],
  [7, 12.5, 7, 14.5],
  [10.18, 11.18, 11.6, 12.6],
];

interface GlyphProps {
  className?: string;
}
