import cx from "classix";

/**
 * A self-contained, presentational reproduction of the "UI magician Agent" panel
 * from the attached Figma frame. It takes no props and holds no state: every
 * string, size and colour below comes from the frame's extracted style guide.
 *
 * This is a one-off smoke test, so it deliberately uses the design's literal
 * values rather than the app's semantic tokens, and its icons are simple inline
 * shapes rather than the frame's exported images (which would mean adding files
 * the request did not ask for).
 */

const FIELD_BOX_CLASSES =
  "h-9 w-full bg-[#272822] px-[19px] text-[11.5px] font-primary-bold leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]";

const FIELD_VARIANT_CLASSES: Record<CardFieldVariant, string> = {
  resting: "border-2 border-[#A5ADAD]",
  emphasised: "border-4 border-[#929291]",
};

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
          UI magician Agent
        </h2>
        <GearIcon />
      </div>

      <div className="ml-[3px] mt-[18px] flex items-center gap-[9px]">
        <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-[#B5B5B5]" />
        <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="ml-[6px] mt-[77px] flex items-center gap-[5px]">
        <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#B5B5B5]" />
        <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
          Add New Design
        </h3>
      </div>

      <div className="mt-[28px] flex flex-col">
        <CardField
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          variant="resting"
        />
      </div>

      <div className="mt-[11px] flex flex-col">
        <CardField
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          variant="emphasised"
        />
      </div>

      <div className="ml-6 mt-[22px] flex gap-[17px]">
        <CardButton label="Awesome" />
        <CardButton label="Prepare" />
      </div>

      <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const CardField = ({
  label,
  placeholder,
  variant,
}: CardFieldProps): JSX.Element => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-[9px]">
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
          {label}
        </span>
        <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#A4A4A3]" />
      </div>
      <input
        readOnly
        aria-label={label}
        placeholder={placeholder}
        className={cx(
          FIELD_BOX_CLASSES,
          FIELD_VARIANT_CLASSES[variant],
          "mt-3"
        )}
      />
    </div>
  );
};

const CardButton = ({ label }: CardButtonProps): JSX.Element => {
  return (
    <button
      type="button"
      className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
    >
      {label}
    </button>
  );
};

const GearIcon = ({ className = "" }: IconProps): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 14 16"
      fill="none"
      className={cx("h-4 w-[14px] shrink-0 text-[#B5B5B5]", className)}
    >
      <circle cx="7" cy="8" r="4.6" stroke="currentColor" strokeWidth="1.3" />
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M7 3.4V1.6" />
        <path d="M7 12.6v1.8" />
        <path d="M11.6 8h1.8" />
        <path d="M.6 8h1.8" />
        <path d="M10.25 4.75l1.28-1.28" />
        <path d="M2.47 12.53l1.28-1.28" />
        <path d="M10.25 11.25l1.28 1.28" />
        <path d="M2.47 3.47l1.28 1.28" />
      </g>
    </svg>
  );
};

const ChevronUpIcon = ({ className = "" }: IconProps): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 8"
      fill="none"
      className={cx("text-[#B5B5B5]", className)}
    >
      <path
        d="M1 7L6 1.5L11 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const InfoIcon = ({ className = "" }: IconProps): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 15 15"
      fill="none"
      className={cx("text-[#A4A4A3]", className)}
    >
      <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1" />
      <path
        d="M7.5 7v4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="7.5" cy="4.5" r="0.9" fill="currentColor" />
    </svg>
  );
};

type CardFieldVariant = "resting" | "emphasised";

interface CardFieldProps {
  label: string;
  placeholder: string;
  variant: CardFieldVariant;
}

interface CardButtonProps {
  label: string;
}

interface IconProps {
  className?: string;
}
