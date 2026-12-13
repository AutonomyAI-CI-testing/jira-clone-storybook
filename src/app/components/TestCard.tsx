import cx from "classix";

/**
 * Colours, sizes and spacing below are read from the Figma frame
 * (508x1016 at 2x, i.e. a 254x508 panel) and written as literals: this frame's
 * dark olive-and-rust palette has no equivalent in the repo's semantic tokens,
 * whose nearest shades are all visibly different.
 */
const PANEL_CLASS = "flex w-[254px] flex-col bg-[#1C1D17] p-5 pb-[62px]";

const HEADING_CLASS = "font-primary-bold text-[13.5px] leading-[16.34px]";

const LABEL_CLASS = "font-primary-bold text-[11.5px] leading-[13.92px]";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]";

const FIELD_BASE_CLASS =
  "mt-3 block w-[211px] bg-[#272822] px-5 font-primary-bold outline-none";

const TOKEN_FIELD_CLASS = cx(
  FIELD_BASE_CLASS,
  "h-[36px] border border-[#A5ADAD] placeholder:text-[11.5px] placeholder:text-[#737470]"
);

const URL_FIELD_CLASS = cx(
  FIELD_BASE_CLASS,
  "h-[37px] border-2 border-[#929291] placeholder:text-[10.5px] placeholder:text-[#71726E]"
);

export const TestCard = (): JSX.Element => (
  <div id="testElem" className={PANEL_CLASS}>
    <div className="flex items-start justify-between">
      <span className={cx(HEADING_CLASS, "text-[#B5B5B5]")}>
        UI magician Agent
      </span>
      <GearIcon />
    </div>

    <div className="mt-5 flex items-center gap-[9px] pl-[3px] text-[#8B9291]">
      <ChevronUpIcon className="h-[5px] w-2" />
      <span className={LABEL_CLASS}>From entire frame to a singl...</span>
    </div>

    <div className="mt-[75px] flex items-center gap-[5px] pl-[6px] text-[#B2B2B1]">
      <ChevronUpIcon className="h-2 w-3" />
      <span className={HEADING_CLASS}>Add New Design</span>
    </div>

    <Field
      id="personal-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName={TOKEN_FIELD_CLASS}
      className="mt-7"
    />

    <Field
      id="design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      inputClassName={URL_FIELD_CLASS}
      className="mt-[11px]"
    />

    <div className="ml-6 mt-5 flex gap-[15px]">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <span className={cx(HEADING_CLASS, "mt-12 text-[#B0B0B0]")}>
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({
  id,
  label,
  placeholder,
  inputClassName,
  className,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-5">
      <label htmlFor={id} className={cx(LABEL_CLASS, "text-[#A4A4A3]")}>
        {label}
      </label>
      <InfoIcon />
    </div>
    <input id={id} placeholder={placeholder} className={inputClassName} />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
  className: string;
}

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-4 w-[14px] shrink-0"
    fill="none"
    stroke="#B5B5B5"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-[15px] w-[15px] shrink-0"
    fill="none"
    stroke="#A4A4A3"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

const ChevronUpIcon = ({ className }: ChevronUpIconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="4.5 7.5 15 9"
    className={cx("shrink-0", className)}
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 15l-6-6-6 6" />
  </svg>
);

interface ChevronUpIconProps {
  className: string;
}
