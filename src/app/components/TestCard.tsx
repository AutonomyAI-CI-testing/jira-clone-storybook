export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1e1e1e] px-5 pb-[61px] pt-5 font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Open agent settings"
        className="h-4 w-3.5 shrink-0 text-[#b5b5b5] flex-center"
      >
        <GearIcon className="h-full w-full" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-[#8b9291]" />
      <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl…
      </span>
    </div>

    <div className="mt-[78px] flex items-center gap-[5px] pl-[6px]">
      <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <h3 className="font-primary-bold text-[#b2b2b1]">Add New Design</h3>
    </div>

    <div className="mt-[28px] flex items-center gap-[10px]">
      <label
        htmlFor="test-card-token"
        className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]" />
    </div>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[18px] text-[11.5px] leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[10px]">
      <label
        htmlFor="test-card-design-url"
        className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]" />
    </div>
    <input
      id="test-card-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] leading-[12.71px] text-[#71726e] outline-none placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <CardButton label="Awesome" />
      <CardButton label="Prepare" />
    </div>

    <h4 className="mt-[47px] font-primary-bold text-[#b0b0b0]">
      Recent Breakdowns
    </h4>
  </div>
);

const CardButton = ({ label }: CardButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] shrink-0 rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078] flex-center"
  >
    {label}
  </button>
);

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth="1.2"
    viewBox="0 0 14 16"
  >
    <circle cx="7" cy="8" r="4.4" />
    <circle cx="7" cy="8" r="1.6" />
    <path d="M7 .8v2.2M7 13v2.2M.9 4.4l1.9 1.1M11.2 10.5l1.9 1.1M.9 11.6l1.9-1.1M11.2 5.5l1.9-1.1" />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    viewBox="0 0 15 15"
  >
    <circle cx="7.5" cy="7.5" r="6.5" />
    <path d="M7.5 6.9v3.5" />
    <circle cx="7.5" cy="4.5" fill="currentColor" r=".6" stroke="none" />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.4"
    viewBox="0 0 12 8"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

interface CardButtonProps {
  label: string;
}

interface IconProps {
  className: string;
}
