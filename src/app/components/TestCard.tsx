const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

const PANEL_BACKGROUND = "bg-black";
const FIELD_BACKGROUND = "bg-[#272822]";

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className={`flex w-[254px] flex-col ${PANEL_BACKGROUND} px-5 py-5 font-primary`}
    >
      <div className="flex items-center justify-between">
        <h1 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUpIcon className="h-[6px] w-[10px] shrink-0 text-[#b5b5b5]" />
        <p className="truncate font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      <h2 className="mt-[77px] flex items-center gap-2 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        <ChevronUpIcon className="h-[8px] w-[12px] shrink-0" />
        Add New Design
      </h2>

      <Field
        className="mt-7"
        id="test-card-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        emphasised={false}
      />

      <Field
        className="mt-[10px]"
        id="test-card-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        emphasised
      />

      <div className="mt-[22px] flex justify-center gap-[17px]">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const Field = ({
  id,
  label,
  placeholder,
  emphasised,
  className = "",
}: FieldProps) => {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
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
        className={`mt-3 w-full ${FIELD_BACKGROUND} px-[18px] py-[11px] font-primary text-[#b5b5b5] outline-none ${
          emphasised
            ? "border-2 border-[#929291] text-[10.5px] placeholder:text-[10.5px] placeholder:text-[#71726e]"
            : "border border-[#a5adad] text-[11.5px] placeholder:text-[11.5px] placeholder:text-[#737470]"
        }`}
      />
    </div>
  );
};

const GearIcon = () => (
  <svg
    viewBox="0 0 16 16"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.3}
    strokeLinecap="round"
    className="h-4 w-4 shrink-0 text-[#b5b5b5]"
  >
    <circle cx="8" cy="8" r="2.3" />
    <path d="M8 1.4v1.9M8 12.7v1.9M1.4 8h1.9M12.7 8h1.9M3.3 3.3l1.4 1.4M11.3 11.3l1.4 1.4M12.7 3.3l-1.4 1.4M4.7 11.3l-1.4 1.4" />
  </svg>
);

const InfoIcon = () => (
  <svg
    viewBox="0 0 16 16"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.3}
    strokeLinecap="round"
    className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
  >
    <circle cx="8" cy="8" r="6.5" />
    <path d="M8 7.2v4" />
    <circle cx="8" cy="4.9" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const ChevronUpIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 12 8"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  /** The frame draws the URL field with a heavier border and a smaller placeholder. */
  emphasised: boolean;
  className?: string;
}
