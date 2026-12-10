import { useId } from "react";
import cx from "classix";

const FRAME_BACKGROUND = "#1b1b1b";
const FIELD_BACKGROUND = "#272822";
const FIELD_BORDER = "#a5adad";
const FIELD_BORDER_BOLD = "#929291";
const BUTTON_BACKGROUND = "#843a17";

const GearIcon = (): JSX.Element => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = (): JSX.Element => (
  <svg
    width="12"
    height="8"
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6.5" />
    <path d="M8 7.2v4" strokeLinecap="round" />
    <circle cx="8" cy="4.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const SectionRow = ({
  className,
  textClassName,
  children,
}: SectionRowProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <ChevronUpIcon />
    <span className={textClassName}>{children}</span>
  </div>
);

const FieldLabel = ({
  htmlFor,
  className,
  children,
}: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <label htmlFor={htmlFor} className="text-[11.5px] leading-[13.92px]">
      {children}
    </label>
    <InfoIcon />
  </div>
);

const CardButton = ({ children }: CardButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded text-[11.5px] leading-[13.92px] text-[#8c8078]"
    style={{ backgroundColor: BUTTON_BACKGROUND }}
  >
    {children}
  </button>
);

export const TestCard = (): JSX.Element => {
  const tokenFieldId = useId();
  const designUrlFieldId = useId();

  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] px-5 py-5 font-primary"
      style={{ backgroundColor: FRAME_BACKGROUND }}
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <span className="text-[#b5b5b5]">
          <GearIcon />
        </span>
      </div>

      <SectionRow
        className="mt-[18px] text-[#8b9291]"
        textClassName="truncate text-[11.5px] leading-[13.92px]"
      >
        From entire frame to a singl...
      </SectionRow>

      <SectionRow
        className="mt-[77px] text-[#b2b2b1]"
        textClassName="text-[13.5px] leading-[16.34px]"
      >
        Add New Design
      </SectionRow>

      <FieldLabel htmlFor={tokenFieldId} className="mt-[28px] text-[#a4a4a3]">
        Personal Access Token
      </FieldLabel>

      <input
        id={tokenFieldId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-9 w-full px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470] focus:outline-none"
        style={{
          backgroundColor: FIELD_BACKGROUND,
          border: `1px solid ${FIELD_BORDER}`,
        }}
      />

      <FieldLabel
        htmlFor={designUrlFieldId}
        className="mt-[11px] text-[#a3a3a2]"
      >
        Design URL
      </FieldLabel>

      <input
        id={designUrlFieldId}
        type="text"
        placeholder="https://www.figma.com/file/"
        className="mt-[11px] h-[37px] w-full px-[20px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e] focus:outline-none"
        style={{
          backgroundColor: FIELD_BACKGROUND,
          border: `2px solid ${FIELD_BORDER_BOLD}`,
        }}
      />

      <div className="mt-[22px] flex justify-end gap-[17px]">
        <CardButton>Awesome</CardButton>
        <CardButton>Prepare</CardButton>
      </div>

      <h3 className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

interface SectionRowProps {
  className: string;
  textClassName: string;
  children: React.ReactNode;
}

interface FieldLabelProps {
  htmlFor: string;
  className: string;
  children: React.ReactNode;
}

interface CardButtonProps {
  children: React.ReactNode;
}
