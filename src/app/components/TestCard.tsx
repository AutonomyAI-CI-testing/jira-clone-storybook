/**
 * Smoke-test card: a static reproduction of the "UI magician Agent" Figma frame.
 *
 * Standalone on purpose — it takes no props, holds no state and is not wired into
 * any route. The frame is a dark panel from a different product, so its colours and
 * type are kept as literal values inside this file rather than mapped onto the
 * app's semantic theme tokens.
 */

type IconProps = {
  size?: number;
  className?: string;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function GearIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...iconProps} width={size} height={size} aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function ChevronUpIcon({ size = 12, className }: IconProps) {
  return (
    <svg {...iconProps} width={size} height={size} aria-hidden="true" className={className}>
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

function InfoIcon({ size = 15, className }: IconProps) {
  return (
    <svg {...iconProps} width={size} height={size} aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <div className="flex items-center gap-[10px] text-[11.5px] leading-[14px] text-[#a4a4a3]">
      <label htmlFor={htmlFor} className="font-semibold">
        {children}
      </label>
      <InfoIcon />
    </div>
  );
}

export default function TestCard() {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-16 pt-5 font-[Inter,sans-serif] text-[#b5b5b5]"
    >
      <div className="flex items-start justify-between">
        <h2 className="text-[13.5px] font-semibold leading-[16px]">UI magician Agent</h2>
        <button
          type="button"
          aria-label="Settings"
          className="text-[#b5b5b5] hover:text-[#dcdcdc] active:text-white"
        >
          <GearIcon />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-[10px] text-[11.5px] leading-[14px] text-[#8b9291]">
        <ChevronUpIcon size={8} />
        <span className="truncate">From entire frame to a singl...</span>
      </div>

      <div className="mt-[75px] flex items-center gap-[10px] text-[13.5px] leading-[16px] text-[#b2b2b1]">
        <ChevronUpIcon />
        <h3 className="font-semibold">Add New Design</h3>
      </div>

      <div className="mt-[28px]">
        <FieldLabel htmlFor="test-card-access-token">Personal Access Token</FieldLabel>
      </div>
      <input
        id="test-card-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] font-semibold text-[#b5b5b5] placeholder:text-[#737470]"
      />

      <div className="mt-[11px]">
        <FieldLabel htmlFor="test-card-design-url">Design URL</FieldLabel>
      </div>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[11.5px] font-semibold text-[#b5b5b5] placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-semibold text-[#8c8078] hover:bg-[#9a4520] active:bg-[#6f3013]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-semibold text-[#8c8078] hover:bg-[#9a4520] active:bg-[#6f3013]"
        >
          Prepare
        </button>
      </div>

      <p className="mt-[47px] text-[13.5px] font-semibold leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
}
