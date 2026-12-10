/**
 * A static reproduction of the "UI magician Agent" frame from Figma.
 *
 * Smoke test only: it takes no props, holds no state and is wired into
 * nothing. Fidelity is deliberately approximate — the colours below are the
 * frame's own values rather than semantic tokens, because no token in the
 * design system is a close match for this palette.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-xs leading-4 text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <GearGlyph />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <ChevronGlyph width={8} height={5} stroke="#8b9291" strokeWidth={1.2} />
      <span className="truncate font-primary-bold text-2xs text-[#8b9291]">
        From entire frame to a singl…
      </span>
    </div>

    <div className="mt-20 flex items-center gap-1.5">
      <ChevronGlyph width={12} height={8} stroke="#b2b2b1" strokeWidth={2} />
      <h2 className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </h2>
    </div>

    <div className="mt-6">
      <div className="flex items-center gap-3">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-2xs text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <InfoGlyph />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border-2 border-[#A5ADAD] bg-[#272822] px-4 font-primary-bold text-2xs text-[#a4a4a3] outline-none placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-3">
      <div className="flex items-center gap-3">
        <label
          htmlFor="test-card-design-url"
          className="font-primary-bold text-2xs text-[#a3a3a2]"
        >
          Design URL
        </label>
        <InfoGlyph />
      </div>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/"
        className="mt-3 h-[37px] w-full border-4 border-[#929291] bg-[#272822] px-4 font-primary-bold text-2xs text-[#a3a3a2] outline-none placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-5 flex justify-center gap-4">
      <CardButton>Awesome</CardButton>
      <CardButton>Prepare</CardButton>
    </div>

    <h2 className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const CardButton = ({ children }: { children: string }): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8c8078]"
  >
    {children}
  </button>
);

const GearGlyph = (): JSX.Element => (
  <svg
    role="img"
    aria-label="Settings"
    width="14"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#b5b5b5"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronGlyph = ({
  width,
  height,
  stroke,
  strokeWidth,
}: ChevronGlyphProps): JSX.Element => (
  <svg
    aria-hidden="true"
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
  >
    <path
      d={`M${strokeWidth / 2} ${height - strokeWidth / 2}L${width / 2} ${
        strokeWidth / 2
      }L${width - strokeWidth / 2} ${height - strokeWidth / 2}`}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoGlyph = (): JSX.Element => (
  <svg
    role="img"
    aria-label="More information"
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
  >
    <circle cx="7.5" cy="7.5" r="6.5" stroke="#a4a4a3" strokeWidth="1" />
    <path
      d="M7.5 7v3.2"
      stroke="#a4a4a3"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.8" r="0.8" fill="#a4a4a3" />
  </svg>
);

interface ChevronGlyphProps {
  width: number;
  height: number;
  stroke: string;
  strokeWidth: number;
}

export default TestCard;
