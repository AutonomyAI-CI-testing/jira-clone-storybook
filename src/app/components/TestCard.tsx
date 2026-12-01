type FieldVariant = "token" | "url";

const FIELD_STYLES = {
  token: {
    label: "text-[#a4a4a3]",
    input:
      "h-[36px] border border-[#a5adad] text-[11.5px] leading-[13.92px] placeholder:text-[#737470]",
  },
  url: {
    label: "text-[#a3a3a2]",
    input:
      "h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] placeholder:text-[#71726e]",
  },
} satisfies Record<FieldVariant, { label: string; input: string }>;

const ACTIONS = ["Awesome", "Prepare"];

const ACTION_CLASS =
  "h-[37px] w-[85px] rounded-[4px] bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]";

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    className="h-[15px] w-[15px] shrink-0 text-[#8b9291]"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
  >
    <circle cx="8" cy="8" r="6.6" />
    <path d="M8 7.3v3.5" strokeLinecap="round" />
    <circle cx="8" cy="4.9" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-[16px] w-[14px] shrink-0 text-[#b5b5b5]"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3.2" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.11a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.11a1.7 1.7 0 0 0 1.56-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1-1.56V3a2 2 0 1 1 4 0v.11a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.56 1H21a2 2 0 1 1 0 4h-.11a1.7 1.7 0 0 0-1.49 1z" />
  </svg>
);

const ChevronUpIcon = ({ className }: { className: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    className={`shrink-0 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1.5 6.5 6 2l4.5 4.5" />
  </svg>
);

const Field = ({ variant, label, placeholder }: FieldProps) => {
  const styles = FIELD_STYLES[variant];

  return (
    <div className="w-[211px]">
      <div className="flex items-center gap-[18px]">
        <span
          className={`font-primary-bold text-[11.5px] leading-[13.92px] ${styles.label}`}
        >
          {label}
        </span>
        <InfoIcon />
      </div>
      <input
        type="text"
        aria-label={label}
        placeholder={placeholder}
        className={`mt-[12px] w-full bg-[#272822] px-[19px] font-primary-bold outline-none ${styles.input}`}
      />
    </div>
  );
};

export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1c1c1c] px-[20px] pt-[20px] font-primary"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUpIcon className="h-[5px] w-[8px] text-[#8b9291]" />
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <ChevronUpIcon className="h-[8px] w-[12px] text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex flex-col gap-[11px]">
      <Field
        variant="token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <Field
        variant="url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-[24px]">
      {ACTIONS.map((action) => (
        <button key={action} type="button" className={ACTION_CLASS}>
          {action}
        </button>
      ))}
    </div>

    <p className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

interface FieldProps {
  variant: FieldVariant;
  label: string;
  placeholder: string;
}
