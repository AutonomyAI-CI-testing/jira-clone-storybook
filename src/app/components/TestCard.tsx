const BUTTON_CLASS =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#000000] p-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearIcon className="h-4 w-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2 pl-1">
      <ChevronUpIcon className="h-[5px] w-2 text-[#8b9291]" />
      <span className="font-primary-bold text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[75px] flex items-center gap-[5px] pl-1.5">
      <ChevronUpIcon className="h-2 w-3 text-[#b2b2b1]" />
      <span className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <label
      htmlFor="testElem-personal-access-token"
      className="mt-7 flex items-center gap-2 font-primary-bold text-2xs text-[#a4a4a3]"
    >
      Personal Access Token
      <InfoIcon className="h-[15px] w-[15px] text-[#a4a4a3]" />
    </label>
    <input
      id="testElem-personal-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-2.5 h-9 w-[211px] border border-[#a5adad] bg-[#272822] pl-[19px] pr-3 text-2xs text-[#b5b5b5] placeholder:text-[#737470]"
    />

    <label
      htmlFor="testElem-design-url"
      className="mt-[11px] flex items-center gap-2 font-primary-bold text-2xs text-[#a3a3a2]"
    >
      Design URL
      <InfoIcon className="h-[15px] w-[15px] text-[#a3a3a2]" />
    </label>
    <input
      id="testElem-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[9px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-[18px] pr-3 text-2xs text-[#b5b5b5] placeholder:text-[#71726e]"
    />

    <div className="ml-6 mt-[21px] flex gap-[17px]">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <span className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M1 7L6 2L11 7" />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 15 15"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    aria-hidden="true"
    className={className}
  >
    <circle cx="7.5" cy="7.5" r="6.75" />
    <path d="M7.5 6.75V11" strokeLinecap="round" />
    <circle cx="7.5" cy="4.25" r="0.75" fill="currentColor" stroke="none" />
  </svg>
);

interface IconProps {
  className?: string;
}
