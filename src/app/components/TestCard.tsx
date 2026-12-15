import cx from "classix";

/**
 * TestCard — a fixed, self-contained reproduction of the "UI magician Agent"
 * panel from the attached Figma frame. No props, no state, no interactivity:
 * the same content on every render.
 *
 * Colours and sizes are the Figma frame's own values, used literally because
 * the panel is a standalone dark surface with no equivalent among the app's
 * themed tokens.
 */

/** Material-style cog, drawn inline because the exported asset is a 14px bitmap. */
const GEAR_PATH =
  "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z";

const ICON_COLOR = "#A5ADAD";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8C8078]";

const GearIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 24 24"
    fill={ICON_COLOR}
    aria-hidden="true"
    focusable="false"
  >
    <path d={GEAR_PATH} />
  </svg>
);

interface ChevronProps {
  width: number;
  height: number;
}

const ChevronUp = ({ width, height }: ChevronProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    stroke={ICON_COLOR}
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M1 6.5L6 1.5L11 6.5" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    stroke={ICON_COLOR}
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="7.5" cy="7.5" r="6.6" strokeWidth="1.2" />
    <circle cx="7.5" cy="4.4" r="0.85" fill={ICON_COLOR} stroke="none" />
    <path d="M7.5 6.7V10.9" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className: string;
  placeholderClassName: string;
  inputClassName: string;
}

const Field = ({
  id,
  label,
  placeholder,
  className,
  placeholderClassName,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-[18px]">
      <label
        htmlFor={id}
        className="text-[11.5px] leading-[13.92px] text-[#A4A4A3]"
      >
        {label}
      </label>
      <InfoIcon />
    </div>
    <input
      id={id}
      type="text"
      readOnly
      placeholder={placeholder}
      className={cx(
        "mt-[11px] h-[37px] w-full border-solid bg-[#272822] px-[19px] font-primary placeholder:font-primary",
        placeholderClassName,
        inputClassName
      )}
    />
  </div>
);

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      <div className="ml-[3px] mt-[21px] flex items-center gap-[9px]">
        <ChevronUp width={8} height={5} />
        <span className="text-[11.5px] leading-[13.92px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="ml-[6px] mt-[74px] flex items-center gap-[5px]">
        <ChevronUp width={12} height={8} />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <Field
        id="testElem-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[28px]"
        placeholderClassName="text-[11.5px] placeholder:text-[#737470]"
        inputClassName="border border-[#A5ADAD]"
      />

      <Field
        id="testElem-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px]"
        placeholderClassName="text-[10.5px] placeholder:text-[#71726E]"
        inputClassName="border-2 border-[#929291]"
      />

      <div className="mt-[22px] flex justify-center gap-[17px]">
        <button type="button" className={BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      <span className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
