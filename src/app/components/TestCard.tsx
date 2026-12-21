import cx from "classix";

const panelClass = cx(
  "min-h-[508px] w-[254px] bg-black px-5 py-5",
  "font-primary text-[11.5px] leading-[13.92px]"
);

const fieldLabelClass = cx(
  "font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
);

const fieldInputClass = cx(
  "w-full bg-[#272822] px-[19px] font-primary text-[11.5px] leading-[13.92px] text-[#737470]",
  "outline-none placeholder:text-[#737470]"
);

const buttonClass = cx(
  "h-[37px] w-[85px] rounded bg-[#843a17]",
  "font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
);

const GearGlyph = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-[14px] shrink-0 text-[#b5b5b5]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3.2" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.54 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.54a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.7a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.46 9v.09A1.7 1.7 0 0 0 21 10.09h.09a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6.91Z" />
  </svg>
);

const ChevronUpGlyph = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 12 8"
    className={cx("shrink-0", className)}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoGlyph = () => (
  <svg
    viewBox="0 0 16 16"
    className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6.5" />
    <path d="M8 7.3v4" strokeLinecap="round" />
    <circle cx="8" cy="4.9" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

const FrameButton = ({ label }: { label: string }) => (
  <button type="button" className={buttonClass}>
    {label}
  </button>
);

interface LabeledFieldProps {
  className: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

const LabeledField = ({
  className,
  label,
  placeholder,
  inputClassName,
}: LabeledFieldProps) => (
  <div className={cx("flex flex-col gap-[11px]", className)}>
    <div className="flex items-center gap-2">
      <span className={fieldLabelClass}>{label}</span>
      <InfoGlyph />
    </div>
    <input
      readOnly
      aria-label={label}
      placeholder={placeholder}
      className={cx(fieldInputClass, inputClassName)}
    />
  </div>
);

export const TestCard = () => (
  <div id="testElem" className={panelClass}>
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearGlyph />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <ChevronUpGlyph className="h-[5px] w-2 text-[#8b9291]" />
      <span className="truncate text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[78px] flex items-center gap-2">
      <ChevronUpGlyph className="h-2 w-3 text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <LabeledField
      className="mt-[28px]"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="h-9 border border-[#a5adad]"
    />
    <LabeledField
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      inputClassName="h-[37px] border-2 border-[#929291]"
    />

    <div className="mt-[23px] flex items-center gap-[17px]">
      <FrameButton label="Awesome" />
      <FrameButton label="Prepare" />
    </div>

    <div className="mt-[46px]">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);

export default TestCard;
