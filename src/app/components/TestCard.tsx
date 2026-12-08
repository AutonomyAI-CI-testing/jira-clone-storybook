import cx from "classix";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[var(--DarkNeutral0)] px-5 py-5 font-primary text-[var(--Neutral400)]"
  >
    {/* Header */}
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <GearGlyph />
    </div>

    {/* Collapsed frame summary */}
    <div className="mt-[18px] flex items-center gap-2 text-[var(--Neutral500)]">
      <ChevronUpGlyph />
      <span className="font-primary-bold text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[76px] flex items-center gap-2">
      <ChevronDownGlyph />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <TestCardField
      className="mt-[28px]"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />
    <TestCardField
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
    />

    {/* Actions */}
    <div className="mt-[22px] flex justify-center gap-[17px]">
      <TestCardButton>Awesome</TestCardButton>
      <TestCardButton>Prepare</TestCardButton>
    </div>

    {/* Recent Breakdowns */}
    <span className="mt-[46px] font-primary-bold text-xs">
      Recent Breakdowns
    </span>
  </div>
);

const TestCardField = ({ className, label, placeholder }: FieldProps) => (
  <label className={cx("block", className)}>
    <span className="flex items-center justify-between text-[var(--Neutral500)]">
      <span className="font-primary-bold text-2xs">{label}</span>
      <InfoGlyph />
    </span>
    <input
      type="text"
      readOnly
      placeholder={placeholder}
      className="mt-3 h-9 w-full rounded border border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-4 font-primary-bold text-2xs text-[var(--Neutral400)] placeholder:text-[var(--Neutral600)]"
    />
  </label>
);

interface FieldProps {
  className?: string;
  label: string;
  placeholder: string;
}

const TestCardButton = ({ children }: ButtonProps) => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-[var(--Neutral400)]"
  >
    {children}
  </button>
);

interface ButtonProps {
  children: string;
}

const GearGlyph = () => (
  <svg
    aria-hidden="true"
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    className="shrink-0"
  >
    <g fill="currentColor">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <rect
          key={angle}
          x="6.2"
          y="0.5"
          width="1.6"
          height="3.5"
          rx="0.8"
          transform={`rotate(${angle} 7 8)`}
        />
      ))}
    </g>
    <circle cx="7" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const ChevronUpGlyph = () => (
  <svg
    aria-hidden="true"
    width="8"
    height="5"
    viewBox="0 0 8 5"
    fill="none"
    className="shrink-0"
  >
    <path
      d="M1 4L4 1L7 4"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronDownGlyph = () => (
  <svg
    aria-hidden="true"
    width="12"
    height="8"
    viewBox="0 0 12 8"
    fill="none"
    className="shrink-0"
  >
    <path
      d="M1.5 2L6 6.5L10.5 2"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoGlyph = () => (
  <svg
    aria-hidden="true"
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" strokeWidth="1" />
    <circle cx="7.5" cy="4.75" r="0.9" fill="currentColor" />
    <rect x="6.75" y="6.75" width="1.5" height="4.5" rx="0.75" fill="currentColor" />
  </svg>
);
