const LABEL_CLASS =
  "flex items-center gap-3 text-[11.5px]/[13.92px] font-semibold";
const FIELD_CLASS = "mt-3 w-full bg-[#272822] outline-none";
const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px]/[13.92px] font-semibold text-[#8c8078]";

const SettingsIcon = () => (
  <svg
    viewBox="0 0 14 16"
    className="h-4 w-3.5 shrink-0 text-[#b5b5b5]"
    aria-hidden="true"
  >
    <circle
      cx="7"
      cy="8"
      r="3.1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <line
        key={angle}
        x1="7"
        y1="1.7"
        x2="7"
        y2="3.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        transform={`rotate(${angle} 7 8)`}
      />
    ))}
  </svg>
);

const ChevronIcon = ({ className }: { className: string }) => (
  <svg viewBox="0 0 12 8" className={className} aria-hidden="true">
    <path
      d="M1 6.5L6 1.5L11 6.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    viewBox="0 0 15 15"
    className="h-[15px] w-[15px] shrink-0 text-[#c9c9c9]"
    aria-hidden="true"
  >
    <circle
      cx="7.5"
      cy="7.5"
      r="6.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="7.5" cy="4.5" r="0.85" fill="currentColor" />
    <rect
      x="6.85"
      y="6.6"
      width="1.3"
      height="4.8"
      rx="0.65"
      fill="currentColor"
    />
  </svg>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 pt-5 font-[Inter,system-ui,sans-serif] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px]/[16.34px] font-semibold text-[#b5b5b5]">
        UI magician Agent
      </span>
      <SettingsIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronIcon className="ml-[3px] h-[5px] w-2 shrink-0 text-[#8b9291]" />
      <span className="whitespace-nowrap text-[11.5px]/[13.92px] font-semibold text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <ChevronIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px]/[16.34px] font-semibold text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <label
      htmlFor="testcard-personal-access-token"
      className={`${LABEL_CLASS} mt-[28px] text-[#a4a4a3]`}
    >
      Personal Access Token
      <InfoIcon />
    </label>
    <input
      id="testcard-personal-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={`${FIELD_CLASS} h-9 border border-[#a5adad] pl-[19px] text-[11.5px]/[13.92px] font-semibold text-[#737470] placeholder:text-[#737470]`}
    />

    <label
      htmlFor="testcard-design-url"
      className={`${LABEL_CLASS} mt-[11px] text-[#a3a3a2]`}
    >
      Design URL
      <InfoIcon />
    </label>
    <input
      id="testcard-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className={`${FIELD_CLASS} h-[37px] border-2 border-[#929291] pl-5 text-[10.5px]/[12.71px] font-semibold text-[#71726e] placeholder:text-[#71726e]`}
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <span className="mt-[47px] text-[13.5px]/[16.34px] font-semibold text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
