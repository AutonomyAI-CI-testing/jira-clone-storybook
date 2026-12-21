import cx from "classix";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "min-h-[508px] w-[254px] p-5",
      "bg-[#1C1D17] font-primary text-[#b5b5b5]"
    )}
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px]">UI magician Agent</span>
      <GearIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUpSmall />
      <span className="font-primary-bold text-[11.5px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <ChevronUp />
      <span className="font-primary-bold text-[13.5px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <span className="font-primary-bold text-[11.5px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <InfoIcon className="text-[#a4a4a3]" />
    </div>

    <input
      aria-label="Personal Access Token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        "mt-3 h-9 w-[211px] border border-[#a5adad] bg-[#272822] pl-[19px]",
        "font-primary-bold text-[11.5px] text-[#737470]",
        "placeholder:text-[#737470]"
      )}
    />

    <div className="mt-[11px] flex items-center gap-2">
      <span className="font-primary-bold text-[11.5px] text-[#a3a3a2]">
        Design URL
      </span>
      <InfoIcon className="text-[#a3a3a2]" />
    </div>

    <input
      aria-label="Design URL"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className={cx(
        "mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-[18px]",
        "font-primary-bold text-[10.5px] text-[#71726e]",
        "placeholder:text-[#71726e]"
      )}
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button type="button" className={BUTTON_CLASSES}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASSES}>
        Prepare
      </button>
    </div>

    <p className="mt-[47px] font-primary-bold text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

const BUTTON_CLASSES = cx(
  "h-[37px] w-[85px] rounded bg-[#843A17]",
  "font-primary-bold text-[11.5px] text-[#8c8078]"
);

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 text-[#b5b5b5]"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpSmall = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 8 5"
    width="8"
    height="5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 text-[#8b9291]"
  >
    <path d="M0.6 4.4 4 1 7.4 4.4" />
  </svg>
);

const ChevronUp = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    width="12"
    height="8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 text-[#b2b2b1]"
  >
    <path d="M1 7 6 2 11 7" />
  </svg>
);

const InfoIcon = ({ className = "" }: IconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 15 15"
    width="15"
    height="15"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    className={cx("shrink-0", className)}
  >
    <circle cx="7.5" cy="7.5" r="6.8" />
    <path d="M7.5 6.9v3.9" strokeLinecap="round" />
    <circle cx="7.5" cy="4.4" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

interface IconProps {
  className?: string;
}
