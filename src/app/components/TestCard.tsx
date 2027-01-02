// Smoke-test card built from a Figma frame: a static panel, no props, no
// state. Colours are the frame's own literals because its dark palette has no
// counterpart in the app's semantic tokens.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between text-[13.5px] leading-[16px] text-[#b5b5b5]">
      <span>UI magician Agent</span>
      <GearIcon className="h-[16px] w-[14px]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[6px] text-[11.5px] leading-[14px] text-[#8b9291]">
      <ChevronUp className="h-[5px] w-[8px]" />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[7px] text-[13.5px] leading-[16px] text-[#b2b2b1]">
      <ChevronUp className="h-[8px] w-[12px]" />
      <span>Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-[6px] text-[11.5px] leading-[14px] text-[#a4a4a3]">
      <span>Personal Access Token</span>
      <InfoIcon className="h-[15px] w-[15px]" />
    </div>

    <input
      readOnly
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-5 text-[11.5px] leading-[14px] text-[#737470] outline-none placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[6px] text-[11.5px] leading-[14px] text-[#a3a3a2]">
      <span>Design URL</span>
      <InfoIcon className="h-[15px] w-[15px]" />
    </div>

    <input
      readOnly
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[11.5px] leading-[14px] text-[#71726e] outline-none placeholder:text-[#71726e]"
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
      <button type="button" className={buttonClass}>
        Awesome
      </button>
      <button type="button" className={buttonClass}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[46px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const buttonClass =
  "h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]";

const ChevronUp = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 12 8" fill="none" aria-hidden="true" className={className}>
    <path
      d="M1 7L6 1.5L11 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 7.2v4"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.7" r="0.9" fill="currentColor" />
  </svg>
);

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
    <circle cx="8" cy="8" r="3.1" stroke="currentColor" strokeWidth="1.3" />
    <circle
      cx="8"
      cy="8"
      r="6.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeDasharray="1.7 2.1"
      strokeLinecap="round"
    />
  </svg>
);

interface IconProps {
  className: string;
}
