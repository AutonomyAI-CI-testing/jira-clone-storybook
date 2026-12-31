/**
 * TestCard — a smoke-test render of the Figma frame "UI magician Agent".
 *
 * Self-contained: no props, no state, no imports. Colours, sizes and spacing are
 * approximations taken from the frame's exported style guide, not from the design
 * tokens (this panel is a standalone dark surface).
 */

const GearIcon = () => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M7 0.4l1.15 1.5 1.85-.3.5 1.8 1.75.75-.75 1.85.75 1.85-1.75.75-.5 1.8-1.85-.3L7 15.6l-1.15-1.5-1.85.3-.5-1.8-1.75-.75.75-1.85-.75-1.85 1.75-.75.5-1.8 1.85.3L7 0.4z"
      fill="#B5B5B5"
    />
    <circle cx="7" cy="8" r="2.6" fill="#1C1D17" />
  </svg>
);

const ChevronUp = ({ size = 8 }: { size?: number }) => (
  <svg
    width={size}
    height={size * 0.65}
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M1 6.5L6 1.5L11 6.5"
      stroke="#8B9291"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ color = "#A4A4A3" }: { color?: string }) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle
      cx="7.5"
      cy="7.5"
      r="6.75"
      stroke={color}
      strokeWidth="1.5"
      fill="none"
    />
    <rect x="6.75" y="6.2" width="1.5" height="5" rx="0.75" fill={color} />
    <rect x="6.75" y="3.4" width="1.5" height="1.5" rx="0.75" fill={color} />
  </svg>
);

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-[20px] pt-[20px] font-primary text-[11.5px] font-semibold leading-[14px]"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      {/* Collapsed note */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <ChevronUp />
        <span className="text-[#8B9291]">From entire frame to a singl...</span>
      </div>

      {/* Section heading */}
      <div className="mt-[76px] flex items-center gap-[5px]">
        <ChevronUp size={12} />
        <span className="text-[13.5px] leading-[16px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-[20px]">
        <span className="text-[#A4A4A3]">Personal Access Token</span>
        <InfoIcon />
      </div>
      <div className="mt-[12px] flex h-[36px] w-[211px] items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
        <span className="text-[#737470]">figd_xxxxxxxxxxxxxxxxxx</span>
      </div>

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-[18px]">
        <span className="text-[#A3A3A2]">Design URL</span>
        <InfoIcon />
      </div>
      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
        <span className="text-[10.5px] leading-[13px] text-[#71726E]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Buttons */}
      <div className="mt-[23px] flex gap-[17px] pl-[24px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843A17] text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843A17] text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-[46px] text-[13.5px] leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </div>
    </div>
  );
};
