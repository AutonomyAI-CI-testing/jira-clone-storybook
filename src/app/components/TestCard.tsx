import cx from "classix";

// The panel is a one-off smoke test of a Figma frame whose dark palette has no
// equivalent among the app's semantic tokens, so its values are written as
// literals here rather than as theme tokens. Kept confined to this component.
const PANEL_CLASS =
  "flex w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-[62px] font-primary";
const META_CLASS = "shrink-0 text-[#B5B5B5]";
const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]";

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={META_CLASS}
  >
    <circle cx="7" cy="8" r="4.2" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="7" cy="8" r="1.6" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M11.2 8H13.2M9.97 10.97L11.38 12.38M7 12.2V14.2M4.03 10.97L2.62 12.38M2.8 8H0.8M4.03 5.03L2.62 3.62M7 3.8V1.8M9.97 5.03L11.38 3.62"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const ChevronIcon = ({ width = 12, height = 8 }: IconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    focusable="false"
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={META_CLASS}
  >
    <path
      d="M1.5 6.25L6 1.75L10.5 6.25"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={META_CLASS}
  >
    <circle
      cx="7.5"
      cy="7.5"
      r="6.75"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <path
      d="M7.5 6.8V10.4"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.7" r="0.7" fill="currentColor" />
  </svg>
);

// The frame's two fields are identical apart from their box metrics, so they
// share this private helper rather than repeating the markup.
const Field = ({
  id,
  label,
  placeholder,
  className,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-3">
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
      name={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-3 w-full bg-[#272822] px-4 text-[#A3A3A2] placeholder:text-[#737470]",
        inputClassName
      )}
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div id="testElem" className={PANEL_CLASS}>
    <div className="flex items-center justify-between">
      <h1 className="text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </h1>
      <GearIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <ChevronIcon width={8} height={5} />
      <p className="min-w-0 truncate text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </p>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <ChevronIcon />
      <h2 className="text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </h2>
    </div>

    <Field
      id="test-card-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[28px]"
      inputClassName="h-9 border border-[#A5ADAD] text-[11.5px] leading-[13.92px]"
    />

    <Field
      id="test-card-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-3"
      inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px]"
    />

    <div className="mt-6 flex gap-[17px] pl-6">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </h2>
  </div>
);

interface IconProps {
  width?: number;
  height?: number;
}

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
  inputClassName?: string;
}
