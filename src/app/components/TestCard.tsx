import cx from "classix";

const GEAR_TOOTH_ANGLES = [0, 45, 90, 135];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] overflow-hidden bg-[#1C1D17] px-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <ChevronUp className="h-[5px] w-2" />
      <span className="whitespace-nowrap text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <ChevronUp className="h-2 w-3" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <InfoIcon />
    </div>

    <div className="mt-2.5 flex h-9 w-[211px] items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
      <span className="whitespace-nowrap text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-3 flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <InfoIcon />
    </div>

    <div className="mt-2.5 flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-5">
      <span className="whitespace-nowrap text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex justify-end gap-[17px]">
      <CardButton>Awesome</CardButton>
      <CardButton>Prepare</CardButton>
    </div>

    <div className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

const ChevronUp = ({ className }: ChevronUpProps): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={cx("shrink-0 text-white", className)}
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

const GearIcon = (): JSX.Element => (
  <svg
    viewBox="0 0 14 16"
    width={14}
    height={16}
    aria-hidden="true"
    className="shrink-0 text-white"
  >
    <g fill="currentColor">
      {GEAR_TOOTH_ANGLES.map((angle) => (
        <rect
          key={angle}
          x="6.1"
          y="1.2"
          width="1.8"
          height="13.6"
          rx="0.9"
          transform={`rotate(${angle} 7 8)`}
        />
      ))}
    </g>
    <circle cx="7" cy="8" r="4.8" fill="currentColor" />
    <circle cx="7" cy="8" r="2.2" fill="#1C1D17" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    viewBox="0 0 15 15"
    width={15}
    height={15}
    aria-hidden="true"
    className="shrink-0 text-white"
  >
    <circle cx="7.5" cy="7.5" r="7" fill="currentColor" />
    <circle cx="7.5" cy="4.2" r="1.1" fill="#1C1D17" />
    <rect x="6.6" y="6.4" width="1.8" height="4.6" rx="0.9" fill="#1C1D17" />
  </svg>
);

const CardButton = ({ children }: CardButtonProps): JSX.Element => (
  <div className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078] flex-center">
    {children}
  </div>
);

interface ChevronUpProps {
  className?: string;
}

interface CardButtonProps {
  children: React.ReactNode;
}
