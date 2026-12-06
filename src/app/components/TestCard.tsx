export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[#B5B5B5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4">
          UI magician Agent
        </span>
        <GearIcon className="shrink-0" />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <ChevronUp size={8} className="shrink-0 text-[#8B9291]" />
        <span className="truncate text-[11.5px] leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[83px] flex items-center gap-[5px]">
        <ChevronUp size={12} className="shrink-0 text-[#B2B2B1]" />
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-[5px]">
        <label
          htmlFor="testcard-personal-access-token"
          className="text-[11.5px] leading-[14px] text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <InfoIcon className="shrink-0 text-[#A4A4A3]" />
      </div>
      <input
        id="testcard-personal-access-token"
        type="text"
        name="personalAccessToken"
        autoComplete="off"
        spellCheck={false}
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] placeholder:text-[#737470]"
      />

      <div className="mt-[13px] flex items-center gap-[5px]">
        <label
          htmlFor="testcard-design-url"
          className="text-[11.5px] leading-[14px] text-[#A3A3A2]"
        >
          Design URL
        </label>
        <InfoIcon className="shrink-0 text-[#A3A3A2]" />
      </div>
      <input
        id="testcard-design-url"
        type="text"
        name="designUrl"
        autoComplete="off"
        spellCheck={false}
        placeholder="https://www.figma.com/file/"
        className="mt-[9px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] placeholder:text-[#71726E]"
      />

      <div className="mt-[22px] flex gap-[17px] pl-6">
        <FrameButton>Awesome</FrameButton>
        <FrameButton>Prepare</FrameButton>
      </div>

      <p className="mt-[49px] font-primary-bold text-[13.5px] leading-4 text-[#B0B0B0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

const FrameButton = ({ children }: FrameButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078] hover:bg-[#9A4520] active:bg-[#6F3013]"
  >
    {children}
  </button>
);

const ChevronUp = ({ size = 12, className }: ChevronUpProps): JSX.Element => (
  <svg
    width={size}
    height={(size * 8) / 12}
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M1.5 6.5 6 2l4.5 4.5"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    width={14}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx={12} cy={12} r={3.2} />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.64h.09A1.7 1.7 0 0 0 10.12 3.08V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.36 9v.09a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.03z" />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    width={15}
    height={15}
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx={7.5} cy={7.5} r={6.75} stroke="currentColor" strokeWidth={1.2} />
    <path
      d="M7.5 6.7v3.9"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
    />
    <circle cx={7.5} cy={4.5} r={0.85} fill="currentColor" />
  </svg>
);

interface FrameButtonProps {
  children: string;
}

interface IconProps {
  className?: string;
}

interface ChevronUpProps extends IconProps {
  size?: number;
}
