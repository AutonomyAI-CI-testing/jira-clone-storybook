import type { ReactNode } from "react";
import cx from "classix";

/**
 * Smoke-test card reproducing the "UI magician Agent" panel from the Figma
 * frame. It is a static, self-contained mock: no props, no state and no
 * behaviour. Colours come from the frame as Tailwind arbitrary values because
 * the frame's dark palette has no counterpart among the app's semantic tokens.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-14 font-primary text-[11.5px] text-[#B5B5B5]"
  >
    <div className="flex items-start justify-between gap-4">
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px]">
        UI magician Agent
      </h2>
      <SettingsIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <UpChevron className="h-[5px] w-2 text-[#8B9291]" />
      <span className="leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-1">
      <UpChevron className="h-2 w-3 text-[#B2B2B1]" />
      <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </h3>
    </div>

    <FieldLabel
      className="mt-7"
      htmlFor="testElem-token"
      text="Personal Access Token"
    />
    <FieldInput
      id="testElem-token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      textClassName="text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      className="mt-3 h-9 border border-[#A5ADAD]"
    />

    <FieldLabel
      className="mt-[11px]"
      htmlFor="testElem-url"
      text="Design URL"
    />
    <FieldInput
      id="testElem-url"
      placeholder="https://www.figma.com/file/:"
      textClassName="text-[10.5px] text-[#71726E] placeholder:text-[#71726E]"
      className="mt-[11px] h-[37px] border-2 border-[#929291]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <PanelButton>Awesome</PanelButton>
      <PanelButton>Prepare</PanelButton>
    </div>

    <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </h3>
  </div>
);

interface FieldLabelProps {
  htmlFor: string;
  text: string;
  className?: string;
}

const FieldLabel = ({ htmlFor, text, className }: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-5", className)}>
    <label htmlFor={htmlFor} className="leading-[13.92px] text-[#A4A4A3]">
      {text}
    </label>
    <InfoIcon />
  </div>
);

interface FieldInputProps {
  id: string;
  placeholder: string;
  /** Font size and colour, including the matching placeholder colour. */
  textClassName: string;
  className?: string;
}

const FieldInput = ({
  id,
  placeholder,
  textClassName,
  className,
}: FieldInputProps): JSX.Element => (
  <input
    id={id}
    type="text"
    placeholder={placeholder}
    className={cx(
      "w-full bg-[#272822] px-[19px] font-primary outline-none",
      textClassName,
      className
    )}
  />
);

interface PanelButtonProps {
  children: ReactNode;
}

const PanelButton = ({ children }: PanelButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] shrink-0 rounded bg-[#843A17] font-primary text-[11.5px] leading-[13.92px] text-[#8C8078]"
  >
    {children}
  </button>
);

interface UpChevronProps {
  className?: string;
}

const UpChevron = ({ className }: UpChevronProps): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cx("shrink-0", className)}
  >
    <path d="M1 7 6 1.5 11 7" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[15px] w-[15px] shrink-0 text-[#A4A4A3]"
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7.4v3.9" />
    <path d="M8 4.8h.01" />
  </svg>
);

const SettingsIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-[14px] shrink-0 text-[#B5B5B5]"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
