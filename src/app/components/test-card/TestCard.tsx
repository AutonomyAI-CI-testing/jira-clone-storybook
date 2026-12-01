export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1e1e1e] px-5 pb-16 pt-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon className="h-4 w-[14px] text-[#b0b0b0]" />
      </div>

      <div className="mt-4 flex items-center gap-[9px] text-[#8b9291]">
        <ChevronUp className="h-[5px] w-2" />
        <span className="text-[11.5px] leading-[14px]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-[5px] text-[#b2b2b1]">
        <ChevronUp className="h-2 w-3" />
        <span className="text-[13.5px] leading-[16px]">Add New Design</span>
      </div>

      <div className="mt-7 flex items-center gap-5 text-[#a4a4a3]">
        <span className="text-[11.5px] leading-[14px]">
          Personal Access Token
        </span>
        <InfoIcon className="h-[15px] w-[15px]" />
      </div>
      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#e6e6e6] outline-none placeholder:text-[#737470]"
      />

      <div className="mt-3 flex items-center gap-5 text-[#a3a3a2]">
        <span className="text-[11.5px] leading-[14px]">Design URL</span>
        <InfoIcon className="h-[15px] w-[15px]" />
      </div>
      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[13px] text-[#e6e6e6] outline-none placeholder:text-[#71726e]"
      />

      <div className="mt-6 flex gap-[17px] pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const ChevronUp = ({ className }: { className?: string }): JSX.Element => (
  <svg viewBox="0 0 12 8" fill="none" aria-hidden="true" className={className}>
    <path
      d="M1.5 6.5L6 2L10.5 6.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: { className?: string }): JSX.Element => (
  <svg viewBox="0 0 15 15" fill="none" aria-hidden="true" className={className}>
    <circle cx="7.5" cy="7.5" r="6.7" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="7.5" cy="4.6" r="0.9" fill="currentColor" />
    <path
      d="M7.5 6.9V10.6"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const GEAR_TEETH = [0, 45, 90, 135, 180, 225, 270, 315];

const GearIcon = ({ className }: { className?: string }): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <circle cx="12" cy="12" r="7.4" stroke="currentColor" strokeWidth="2" />
    {GEAR_TEETH.map((angle) => (
      <rect
        key={angle}
        x="10.7"
        y="0.9"
        width="2.6"
        height="4.4"
        rx="1"
        fill="currentColor"
        transform={`rotate(${angle} 12 12)`}
      />
    ))}
  </svg>
);
