import cx from "classix";

type FieldTone = "token" | "url";

interface FieldToneStyles {
  input: string;
  placeholder: string;
}

const FIELD_TONES: Record<FieldTone, FieldToneStyles> = {
  token: {
    input: "border border-[#A5ADAD]",
    placeholder: "text-[11.5px] placeholder:text-[#737470]",
  },
  url: {
    input: "border-2 border-[#929291]",
    placeholder: "text-[10.5px] placeholder:text-[#71726E]",
  },
};

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <GearIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8B9291]">
      <ChevronIcon />
      <span className="truncate text-[11.5px] leading-[14px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#B2B2B1]">
      <ChevronIcon />
      <span className="font-primary-bold text-[13.5px] leading-[16px]">
        Add New Design
      </span>
    </div>

    <Field
      id="test-card-personal-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      tone="token"
      className="mt-[28px]"
    />

    <Field
      id="test-card-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      tone="url"
      className="mt-[13px]"
    />

    <div className="mt-[22px] flex gap-[22px]">
      <PillButton>Awesome</PillButton>
      <PillButton>Prepare</PillButton>
    </div>

    <span className="mt-[49px] font-primary-bold text-[13.5px] leading-[16px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  tone: FieldTone;
  className?: string;
}

const Field = ({ id, label, placeholder, tone, className }: FieldProps) => (
  <div className={className}>
    <div className="flex items-center gap-2 text-[#A4A4A3]">
      <label htmlFor={id} className="text-[11.5px] leading-[14px]">
        {label}
      </label>
      <InfoIcon />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-[10px] h-[36px] w-full bg-[#272822] px-[18px] leading-[14px] text-[#B5B5B5] outline-none",
        FIELD_TONES[tone].input,
        FIELD_TONES[tone].placeholder
      )}
    />
  </div>
);

const PillButton = ({ children }: { children: React.ReactNode }) => (
  <button
    type="button"
    className="h-[37px] w-[85px] cursor-pointer rounded-[4px] bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078] hover:bg-[#96451C] active:bg-[#6E2F12]"
  >
    {children}
  </button>
);

const ChevronIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    fill="none"
    className="h-[8px] w-[12px] shrink-0"
  >
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    className="h-[15px] w-[15px] shrink-0"
  >
    <circle cx="8" cy="8" r="6.75" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M8 7.25v3.75"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.75" r="0.9" fill="currentColor" />
  </svg>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[16px] w-[16px] shrink-0 text-[#B5B5B5]"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
