import cx from "classix";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1C1D17] p-5 font-primary-bold text-[13.5px] leading-[16px] text-[#B5B5B5]"
  >
    <div className="flex items-start justify-between">
      <span>UI magician Agent</span>
      <GearIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px] text-[11.5px] leading-[14px] text-[#8B9291]">
      <ChevronUp width={8} height={5} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[76px] flex items-center gap-[5px] pl-1.5 text-[#B2B2B1]">
      <ChevronUp width={12} height={8} />
      <span>Add New Design</span>
    </div>

    <FieldRow
      className="mt-[28px]"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />

    <FieldRow
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      emphasised
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <CardButton label="Awesome" />
      <CardButton label="Prepare" />
    </div>

    <div className="mt-[47px] text-[#B0B0B0]">Recent Breakdowns</div>
  </div>
);

interface FieldRowProps {
  label: string;
  placeholder: string;
  /** Draws the heavier outline the frame gives its second field. */
  emphasised?: boolean;
  className?: string;
}

const FieldRow = ({
  label,
  placeholder,
  emphasised = false,
  className,
}: FieldRowProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-5 text-[11.5px] leading-[14px] text-[#A4A4A3]">
      <span>{label}</span>
      <InfoIcon />
    </div>
    <input
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-[12px] w-full border bg-[#272822] px-[18px] outline-none",
        emphasised
          ? "h-[37px] border-2 border-[#929291] text-[10.5px] leading-[13px] text-[#71726E] placeholder:text-[#71726E]"
          : "h-[36px] border-[#A5ADAD] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
      )}
    />
  </div>
);

interface CardButtonProps {
  label: string;
}

const CardButton = ({ label }: CardButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]"
  >
    {label}
  </button>
);

interface ChevronUpProps {
  width: number;
  height: number;
}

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
      d="M1 7L6 2L11 7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg
    width={14}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width={15}
    height={15}
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" />
    <path
      d="M7.5 6.5V11"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.3" r="0.75" fill="currentColor" />
  </svg>
);
