/**
 * Smoke-test component: a static render of the "UI magician Agent" panel from the
 * referenced Figma frame. Self-contained, takes no props, and is not mounted by any
 * route — it exists only to confirm a design-to-component build lands on screen.
 *
 * The frame's own colours (rust buttons, olive-black fields) map to no semantic token,
 * so they are written as arbitrary Tailwind values here rather than borrowing a role.
 */

const PANEL_OFFSET_X = "left-5";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="relative h-[508px] w-[254px] overflow-hidden bg-black font-primary-bold"
    >
      {/* Header */}
      <span
        className={`absolute ${PANEL_OFFSET_X} top-5 whitespace-nowrap text-sm leading-none text-[#b5b5b5]`}
      >
        UI magician Agent
      </span>
      <GearIcon className="absolute left-[216px] top-5 h-4 w-3.5 text-[#b5b5b5]" />

      {/* Collapsed section row */}
      <ChevronUpIcon className="absolute left-[23px] top-[57px] h-[5px] w-2 text-[#8b9291]" />
      <span className="absolute left-10 top-[54px] whitespace-nowrap text-xs leading-none text-[#8b9291]">
        From entire frame to a singl...
      </span>

      {/* Add New Design */}
      <ChevronUpIcon className="absolute left-[26px] top-[150px] h-2 w-3 text-[#b2b2b1]" />
      <span className="absolute left-[43px] top-[145px] whitespace-nowrap text-sm leading-none text-[#b2b2b1]">
        Add New Design
      </span>

      {/* Personal Access Token */}
      <span
        className={`absolute ${PANEL_OFFSET_X} top-[189px] whitespace-nowrap text-xs leading-none text-[#a4a4a3]`}
      >
        Personal Access Token
      </span>
      <InfoIcon className="absolute left-[173px] top-[187px] h-[15px] w-[15px] text-[#a4a4a3]" />
      <div className="absolute left-5 top-[215px] flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
        <span className="whitespace-nowrap text-xs leading-none text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL */}
      <span
        className={`absolute ${PANEL_OFFSET_X} top-[262px] whitespace-nowrap text-xs leading-none text-[#a3a3a2]`}
      >
        Design URL
      </span>
      <InfoIcon className="absolute left-[100px] top-[260px] h-[15px] w-[15px] text-[#a3a3a2]" />
      <div className="absolute left-5 top-[287px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-5">
        <span className="whitespace-nowrap text-2xs leading-none text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <button
        type="button"
        className="absolute left-11 top-[347px] flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-xs leading-none text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="absolute left-[146px] top-[346px] flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-xs leading-none text-[#8c8078]"
      >
        Prepare
      </button>

      {/* Recent Breakdowns */}
      <span
        className={`absolute ${PANEL_OFFSET_X} top-[430px] whitespace-nowrap text-sm leading-none text-[#b0b0b0]`}
      >
        Recent Breakdowns
      </span>
    </div>
  );
};

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
    <path
      d="M8 10.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M12.9 8c0-.35-.04-.69-.12-1.02l1.3-1.02-1.4-2.42-1.55.63a4.9 4.9 0 0 0-1.77-1.02L9.14 1.5H6.86l-.22 1.65a4.9 4.9 0 0 0-1.77 1.02l-1.55-.63-1.4 2.42 1.3 1.02a5 5 0 0 0 0 2.04l-1.3 1.02 1.4 2.42 1.55-.63a4.9 4.9 0 0 0 1.77 1.02l.22 1.65h2.28l.22-1.65a4.9 4.9 0 0 0 1.77-1.02l1.55.63 1.4-2.42-1.3-1.02c.08-.33.12-.67.12-1.02Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 12 8" className={className} fill="none" aria-hidden="true">
    <path
      d="M1 7 6 1.5 11 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 7.2v3.6"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="8" cy="5" r="0.85" fill="currentColor" />
  </svg>
);

interface IconProps {
  className?: string;
}
