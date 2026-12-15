/**
 * TestCard
 *
 * A self-contained reproduction of the "UI magician Agent" panel from the
 * attached Figma frame (254x508). Smoke test only: spacing, colours and type
 * are approximations of the frame, deliberately not pixel-perfect.
 *
 * The frame's palette sits outside this repo's semantic theme tokens, so the
 * values below are the frame's own as Tailwind arbitrary values. Nothing here
 * reads from the design system, and nothing outside this file is affected.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1b1b1b] px-5 pb-[58px] pt-5 font-primary"
    >
      {/* Header: title + settings gear */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-sm text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-3.5 flex items-center gap-2">
        <ChevronUp width={8} height={5} className="text-[#8b9291]" />
        <span className="truncate font-primary text-xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section header */}
      <div className="mt-[75px] flex items-center gap-2">
        <ChevronUp width={12} height={8} className="text-[#b2b2b1]" />
        <span className="font-primary-bold text-sm text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-6">
        <label
          htmlFor="test-card-access-token"
          className="flex items-center gap-1.5 font-primary text-xs text-[#a4a4a3]"
        >
          Personal Access Token
          <InfoIcon />
        </label>
        <input
          id="test-card-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-2.5 h-9 w-full border border-[#a5adad] bg-[#272822] px-4 font-primary text-xs text-[#a4a4a3] placeholder:text-[#737470] focus:outline-none"
        />
      </div>

      {/* Design URL */}
      <div className="mt-[11px]">
        <label
          htmlFor="test-card-design-url"
          className="flex items-center gap-1.5 font-primary text-xs text-[#a3a3a2]"
        >
          Design URL
          <InfoIcon />
        </label>
        <input
          id="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/"
          className="mt-[9px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-4 font-primary text-xs text-[#a3a3a2] placeholder:text-[#71726e] focus:outline-none"
        />
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex gap-[17px] pl-6">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      {/* Recent */}
      <h2 className="mt-[47px] font-primary-bold text-sm text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const ActionButton = ({ children }: { children: React.ReactNode }) => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-xs text-[#8c8078] hover:bg-[#96431c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#843a17]"
  >
    {children}
  </button>
);

const ChevronUp = ({
  width,
  height,
  className,
}: {
  width: number;
  height: number;
  className?: string;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    width={width}
    height={height}
    fill="none"
    className={`shrink-0 ${className ?? ""}`}
  >
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width={15}
    height={15}
    fill="none"
    className="shrink-0 text-[#a4a4a3]"
  >
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 7.2v4.3"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.7" r="0.9" fill="currentColor" />
  </svg>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={14}
    height={16}
    fill="none"
    className="shrink-0 text-[#b5b5b5]"
  >
    <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);
