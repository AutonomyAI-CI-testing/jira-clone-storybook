/**
 * Smoke-test component built from the "UI magician Agent" Figma frame.
 *
 * Self-contained: takes no props, holds no state, and renders fixed markup only.
 * Layout is Tailwind; colours are the frame's own hexes because this dark palette
 * has no equivalent in the repo's semantic tokens.
 */

const ChevronUp = ({ width, height }: { width: number; height: number }) => (
  <svg
    aria-hidden="true"
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    className="shrink-0"
  >
    <path
      d={`M1 ${height - 1} L${width / 2} 1 L${width - 1} ${height - 1}`}
      stroke="#b5b5b5"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    role="img"
    aria-label="More information"
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.4" stroke="#b5b5b5" strokeWidth="1.2" />
    <circle cx="7.5" cy="4.8" r="0.9" fill="#b5b5b5" />
    <path
      d="M7.5 7v3.4"
      stroke="#b5b5b5"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    className="shrink-0"
  >
    <circle cx="7" cy="8" r="2.4" stroke="#b5b5b5" strokeWidth="1.2" />
    <path
      d="M7 1.3l1.05 1.5 1.82-.34.5 1.78 1.73.74-.74 1.72.74 1.72-1.73.74-.5 1.78-1.82-.34L7 14.7l-1.05-1.5-1.82.34-.5-1.78-1.73-.74.74-1.72-.74-1.72 1.73-.74.5-1.78 1.82.34L7 1.3Z"
      stroke="#b5b5b5"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary-bold"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Settings"
        className="cursor-pointer rounded-full"
      >
        <GearIcon />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUp width={8} height={5} />
      <span className="min-w-0 truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[9px]">
      <ChevronUp width={12} height={8} />
      <span className="text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <InfoIcon />
    </div>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#a4a4a3] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="test-card-url"
        className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <InfoIcon />
    </div>
    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#a3a3a2] placeholder:text-[#71726e]"
    />

    <div className="mt-[21px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[45px] text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);
