const ChevronUp = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 10 6"
    width="10"
    height="6"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M1 5 5 1l4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 15 15"
    width="15"
    height="15"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" strokeWidth="1" />
    <path
      d="M7.5 6.9v3.4"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.9" r="0.8" fill="currentColor" />
  </svg>
);

const GearIcon = () => (
  <svg
    viewBox="0 0 14 16"
    width="14"
    height="16"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[#B5B5B5]"
  >
    <circle cx="7" cy="8" r="2.3" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M7 1.4v2.1M7 12.5v2.1M2.3 4.9l1.8 1M9.9 10.1l1.8 1M2.3 11.1l1.8-1M9.9 5.9l1.8-1"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export function TestCard(): JSX.Element {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] font-semibold leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-[7px]">
        <ChevronUp className="shrink-0 text-[#8B9291]" />
        <span className="truncate text-[11.5px] font-semibold leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-[9px]">
        <ChevronUp className="shrink-0 text-[#B2B2B1]" />
        <span className="text-[13.5px] font-semibold leading-[16px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-[10px]">
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#A4A4A3]">
          Personal Access Token
        </span>
        <InfoIcon className="shrink-0 text-[#A4A4A3]" />
      </div>
      <input
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-[36px] w-[211px] border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] font-semibold text-[#737470] outline-none placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-[10px]">
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#A3A3A2]">
          Design URL
        </span>
        <InfoIcon className="shrink-0 text-[#A3A3A2]" />
      </div>
      <input
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] font-semibold text-[#71726E] outline-none placeholder:text-[#71726E]"
      />

      <div className="mt-[20px] flex gap-[15px] pl-[23px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] text-[13.5px] font-semibold leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </h2>
    </div>
  );
}

export default TestCard;
