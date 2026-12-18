// Smoke-test component built from the "UI magician Agent" Figma frame.
// It is self-contained and is not wired into the app.
//
// The frame's colours are used as literal values on purpose: none of the repo's
// semantic tokens is close to them, and this off-system panel must never pick up
// a theme.

const ACTION_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
    >
      <div className="flex items-center justify-between font-primary-bold text-xs text-[#b5b5b5]">
        <span>UI magician Agent</span>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-2 text-2xs text-[#8b9291]">
        <ChevronUp width={8} height={5} />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-2 font-primary-bold text-xs text-[#b2b2b1]">
        <ChevronUp width={12} height={8} />
        <span>Add New Design</span>
      </div>

      <div className="mt-7 flex items-center gap-1.5 text-2xs text-[#a4a4a3]">
        <label htmlFor="test-card-token">Personal Access Token</label>
        <InfoIcon />
      </div>
      <input
        id="test-card-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        aria-label="Personal Access Token"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-2xs text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-1.5 text-2xs text-[#a3a3a2]">
        <label htmlFor="test-card-url">Design URL</label>
        <InfoIcon />
      </div>
      <input
        id="test-card-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        aria-label="Design URL"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-2xs text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px] pl-6">
        {ACTION_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-2xs text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-[47px] font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

// The glyphs below are drawn inline so the component stays a single file. They
// take their colour from the row they sit in.

const ChevronUp = ({ width, height }: ChevronUpProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M1 6.6 6 1.4l5 5.2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.7" stroke="currentColor" strokeWidth="1.1" />
    <path
      d="M7.5 6.9v3.3"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.7" r="0.8" fill="currentColor" />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M7 2.6v2.8M7 10.6v2.8M1.6 8h2.8M9.6 8h2.8M8.84 6.16l1.98-1.98M5.16 9.84l-2 2M8.84 9.84l1.98 1.98M5.16 6.16 3.18 4.18"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

interface ChevronUpProps {
  width: number;
  height: number;
}
