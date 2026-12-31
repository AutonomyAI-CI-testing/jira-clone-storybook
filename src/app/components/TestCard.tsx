/**
 * TestCard — a self-contained reproduction of the "UI magician Agent" panel.
 *
 * Smoke test: no props, no state, no data. Placement is taken from the Figma
 * frame's own coordinates rather than re-derived as a layout rhythm, and the
 * colours are the design's literal values (the frame's charcoal-green/rust
 * palette has no counterpart in this repo's semantic token set).
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="relative h-[508px] w-[254px] bg-[#1C1D17] font-[Inter,ui-sans-serif,system-ui,sans-serif]"
    >
      <span className="absolute left-[20px] top-[20px] text-[13.5px] font-semibold leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <SettingsIcon className="absolute left-[216px] top-[20px] text-[#B5B5B5]" />

      <ChevronUpIcon className="absolute left-[23px] top-[57px] h-[5px] w-[8px] text-[#8B9291]" />
      <span className="absolute left-[40px] top-[54px] max-w-[194px] truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8B9291]">
        From entire frame to a single component
      </span>

      <ChevronUpIcon className="absolute left-[26px] top-[150px] h-[8px] w-[12px] text-[#B2B2B1]" />
      <span className="absolute left-[43px] top-[145px] text-[13.5px] font-semibold leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>

      <span className="absolute left-[20px] top-[189px] text-[11.5px] font-semibold leading-[13.92px] text-[#A4A4A3]">
        Personal Access Token
      </span>
      <InfoIcon className="absolute left-[173px] top-[187px] text-[#A4A4A3]" />
      <input
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="absolute left-[20px] top-[215px] h-[36px] w-[211px] border border-[#A5ADAD] bg-[#272822] pl-[18px] text-[11.5px] font-semibold text-[#737470] outline-none placeholder:text-[#737470]"
      />

      <span className="absolute left-[20px] top-[262px] text-[11.5px] font-semibold leading-[13.92px] text-[#A3A3A2]">
        Design URL
      </span>
      <InfoIcon className="absolute left-[100px] top-[260px] text-[#A3A3A2]" />
      <input
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="absolute left-[20px] top-[287px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-[18px] text-[10.5px] font-semibold text-[#71726E] outline-none placeholder:text-[#71726E]"
      />

      <div className="absolute left-[44px] top-[346px] flex gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843A17] text-[11.5px] font-semibold text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843A17] text-[11.5px] font-semibold text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <span className="absolute left-[20px] top-[430px] text-[13.5px] font-semibold leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

interface IconProps {
  className?: string;
}

const SettingsIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-[16px] w-[14px] ${className ?? ""}`}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-[15px] w-[15px] ${className ?? ""}`}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);
