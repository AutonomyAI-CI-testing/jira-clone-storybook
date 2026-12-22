import cx from "classix";

// Smoke-test fixture: renders the "UI magician Agent" panel from the Figma frame.
// Self-contained (no props) and deliberately not wired into any screen. The frame
// is a black / orange-brown dark panel whose colours have no equivalent in the
// repo's semantic tokens, so they are used as literal values here.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary"
    >
      {/* Frame top strip */}
      <div className="h-[9px] w-full shrink-0 bg-[#141414]" />

      <div className="flex flex-1 flex-col px-5">
        {/* Header */}
        <div className="mt-5 flex items-start justify-between">
          <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
            UI magician Agent
          </h2>
          <GearIcon />
        </div>

        {/* Collapsed description row */}
        <div className="mt-[22px] flex items-center gap-2">
          <ChevronUpIcon />
          <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
            From entire frame to a singl...
          </span>
        </div>

        {/* Section heading */}
        <div className="mt-[62px] flex items-center gap-2">
          <ChevronUpIcon />
          <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
            Add New Design
          </h3>
        </div>

        {/* Personal Access Token field */}
        <FieldLabel
          label="Personal Access Token"
          className="mt-[28px] text-[#a4a4a3]"
        />
        <div className="mt-3 flex h-9 w-[211px] items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
          <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470]">
            figd_xxxxxxxxxxxxxxxxxx
          </span>
        </div>

        {/* Design URL field */}
        <FieldLabel label="Design URL" className="mt-3 text-[#a3a3a2]" />
        <div className="mt-3 flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
          <span className="font-primary-bold text-[10.5px] leading-[12.71px] text-[#71726e]">
            https://www.figma.com/file/:
          </span>
        </div>

        {/* Actions */}
        <div className="mt-[21px] flex gap-4 pl-6">
          <FrameButton>Awesome</FrameButton>
          <FrameButton>Prepare</FrameButton>
        </div>

        {/* Footer heading */}
        <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
          Recent Breakdowns
        </h3>
      </div>
    </div>
  );
};

const FieldLabel = ({ label, className }: FieldLabelProps): JSX.Element => {
  return (
    <div className={cx("flex items-center gap-2", className)}>
      <span className="font-primary-bold text-[11.5px] leading-[13.92px]">
        {label}
      </span>
      <InfoIcon />
    </div>
  );
};

const FrameButton = ({ children }: FrameButtonProps): JSX.Element => {
  return (
    <button
      type="button"
      className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078] hover:bg-[#9c4520] active:bg-[#6f3013]"
    >
      {children}
    </button>
  );
};

const GearIcon = (): JSX.Element => {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#b5b5b5]"
    >
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const ChevronUpIcon = (): JSX.Element => {
  return (
    <svg
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#b2b2b1]"
    >
      <path
        d="M1 5L5 1L9 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const InfoIcon = (): JSX.Element => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#b5b5b5]"
    >
      <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" />
      <path d="M7.5 6.6V11" stroke="currentColor" strokeLinecap="round" />
      <circle cx="7.5" cy="4.2" r="0.9" fill="currentColor" />
    </svg>
  );
};

interface FieldLabelProps {
  label: string;
  className: string;
}

interface FrameButtonProps {
  children: string;
}
