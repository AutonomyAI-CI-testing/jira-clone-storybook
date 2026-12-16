import cx from "classix";

// Colours and metrics come from the attached Figma frame, which uses its own
// dark palette rather than this app's semantic tokens, so they are written as
// literal values on purpose.
const inputStyleByVariant = {
  token: "mt-2 h-[39px] border border-[#A5ADAD] placeholder:text-[#737470]",
  url: "mt-[7px] h-[41px] border-2 border-[#929291] placeholder:text-[#71726E]",
} as const;

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1C1D17] font-primary-bold text-[#B5B5B5]"
    >
      {/* Thin strip across the top edge of the frame. */}
      <div aria-hidden="true" className="h-[9px] w-full bg-[#161711]" />

      <div className="px-5 pt-[11px]">
        <div className="flex items-center justify-between">
          <span className="text-xs">UI magician Agent</span>
          <GearIcon />
        </div>

        <SectionHeader
          className="mt-[18px]"
          size="sm"
          label="From entire frame to a singl..."
        />
        <SectionHeader className="mt-[75px]" size="lg" label="Add New Design" />

        <Field
          className="mt-7"
          id="test-card-access-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          variant="token"
        />
        <Field
          className="mt-2.5"
          id="test-card-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          variant="url"
        />

        <div className="mt-[19px] flex gap-[15px] pl-[23px]">
          <CardButton>Awesome</CardButton>
          <CardButton>Prepare</CardButton>
        </div>

        <span className="mt-[49px] block text-xs text-[#B0B0B0]">
          Recent Breakdowns
        </span>
      </div>
    </div>
  );
};

const SectionHeader = ({
  className,
  label,
  size,
}: SectionHeaderProps): JSX.Element => {
  return (
    <div className={cx("flex items-center gap-3", className)}>
      <ChevronIcon size={size} />
      <span
        className={cx(
          size === "lg" ? "text-xs text-[#B2B2B1]" : "text-2xs text-[#8B9291]"
        )}
      >
        {label}
      </span>
    </div>
  );
};

const Field = ({
  className,
  id,
  label,
  placeholder,
  variant,
}: FieldProps): JSX.Element => {
  return (
    <div className={className}>
      <div className="flex items-center gap-5">
        <label htmlFor={id} className="text-2xs text-[#A4A4A3]">
          {label}
        </label>
        <InfoIcon />
      </div>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        className={cx(
          "block w-full bg-[#272822] px-[19px] text-2xs text-[#B5B5B5]",
          inputStyleByVariant[variant]
        )}
      />
    </div>
  );
};

const CardButton = ({ children }: CardButtonProps): JSX.Element => {
  return (
    <button
      type="button"
      className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] text-2xs text-[#8C8078] flex-center"
    >
      {children}
    </button>
  );
};

const ChevronIcon = ({ size }: ChevronIconProps): JSX.Element => {
  const isLarge = size === "lg";

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={isLarge ? 12 : 8}
      height={isLarge ? 7.5 : 5}
      viewBox="0 0 8 5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[#B5B5B5]"
    >
      <path d="M1 4 4 1l3 3" />
    </svg>
  );
};

const GearIcon = (): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="14"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[#B5B5B5]"
    >
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.1 14.6a1.6 1.6 0 0 0 .3 1.8l.1.1a1.9 1.9 0 1 1-2.7 2.7l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5v.2a1.9 1.9 0 1 1-3.8 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a1.9 1.9 0 1 1-2.7-2.7l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H2.9a1.9 1.9 0 1 1 0-3.8h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a1.9 1.9 0 1 1 2.7-2.7l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V2.9a1.9 1.9 0 1 1 3.8 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a1.9 1.9 0 1 1 2.7 2.7l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.2a1.9 1.9 0 1 1 0 3.8h-.1a1.6 1.6 0 0 0-1.5 1Z" />
    </svg>
  );
};

const InfoIcon = (): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[#B5B5B5]"
    >
      <circle cx="7.5" cy="7.5" r="6.5" />
      <path d="M7.5 7v3.3" />
      <path d="M7.5 4.7h.01" />
    </svg>
  );
};

interface SectionHeaderProps {
  className: string;
  label: string;
  size: "sm" | "lg";
}

interface FieldProps {
  className: string;
  id: string;
  label: string;
  placeholder: string;
  variant: keyof typeof inputStyleByVariant;
}

interface CardButtonProps {
  children: React.ReactNode;
}

interface ChevronIconProps {
  size: "sm" | "lg";
}
