/**
 * TestCard
 *
 * A self-contained replica of the "UI magician Agent" Figma frame
 * (frame 254 x 508). Smoke-test component: it takes no props, holds no state
 * and is not wired into any route. Every colour is the frame's own dark
 * palette rather than this app's semantic tokens, because the frame is a
 * fixed dark panel and the app's tokens are light-by-default.
 *
 * See task/PLAN.md for the source values and the design references.
 */

const FIELD_BG = "#272822";
const FIELD_OUTLINE = "#A5ADAD";
const FIELD_OUTLINE_STRONG = "#929291";
const BUTTON_BG = "#843A17";

interface GlyphProps {
  className?: string;
}

const ChevronUpIcon = ({ className = "" }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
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

const InfoIcon = ({ className = "" }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="8" cy="4.9" r="0.95" fill="currentColor" />
    <path
      d="M8 7.2v3.7"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const GearIcon = ({ className = "" }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1C1D17] px-5 pt-5 font-[Inter,sans-serif] text-[#b5b5b5]"
  >
    {/* Top edge strip drawn in the frame (254 x 9 at y=0). */}
    <div className="-mx-5 -mt-5 mb-[11px] h-[9px] w-[254px] shrink-0 bg-black" />

    {/* Title row (y=20). */}
    <div className="flex h-[16px] shrink-0 items-center justify-between">
      <span className="text-[13.5px] font-semibold leading-[16.34px]">
        UI magician Agent
      </span>
      <GearIcon className="h-[16px] w-[14px] shrink-0 text-[#b5b5b5]" />
    </div>

    {/* Collapsed row (y=54). */}
    <div className="mt-[18px] flex h-[14px] shrink-0 items-center gap-3 text-[#8b9291]">
      <ChevronUpIcon className="h-[5px] w-[8px] shrink-0" />
      <span className="truncate text-[11.5px] font-semibold leading-[13.92px]">
        From entire frame to a singl...
      </span>
    </div>

    {/* "Add New Design" (y=145). */}
    <div className="mt-[77px] flex h-[16px] shrink-0 items-center gap-1.5 text-[#b2b2b1]">
      <ChevronUpIcon className="h-[8px] w-[12px] shrink-0" />
      <span className="text-[13.5px] font-semibold leading-[16.34px]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token (label y=189, field y=215). */}
    <div className="mt-[28px] flex h-[14px] shrink-0 items-center gap-2 text-[#a4a4a3]">
      <span className="text-[11.5px] font-semibold leading-[13.92px]">
        Personal Access Token
      </span>
      <InfoIcon className="h-[15px] w-[15px] shrink-0" />
    </div>
    <input
      readOnly
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-[36px] w-full shrink-0 px-[19px] text-[11.5px] font-semibold text-[#737470] placeholder:text-[#737470]"
      style={{
        backgroundColor: FIELD_BG,
        outline: `1px solid ${FIELD_OUTLINE}`,
      }}
    />

    {/* Design URL (label y=262, field y=287). */}
    <div className="mt-[11px] flex h-[14px] shrink-0 items-center gap-5 text-[#a3a3a2]">
      <span className="text-[11.5px] font-semibold leading-[13.92px]">
        Design URL
      </span>
      <InfoIcon className="h-[15px] w-[15px] shrink-0" />
    </div>
    <input
      readOnly
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full shrink-0 px-5 text-[10.5px] font-semibold text-[#71726e] placeholder:text-[#71726e]"
      style={{
        backgroundColor: FIELD_BG,
        outline: `2px solid ${FIELD_OUTLINE_STRONG}`,
      }}
    />

    {/* Buttons (y=346). */}
    <div className="mt-[22px] flex shrink-0 gap-[17px] pl-1">
      <button
        type="button"
        className="h-[37px] w-[85px] shrink-0 rounded text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
        style={{ backgroundColor: BUTTON_BG }}
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] shrink-0 rounded text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
        style={{ backgroundColor: BUTTON_BG }}
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns (y=430). */}
    <h2 className="mt-[47px] shrink-0 text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
