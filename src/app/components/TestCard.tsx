/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Self-contained on purpose: no props, no state and no data source. The small
 * icons are drawn inline (the design exports them as 5x5-15x16 raster PNGs)
 * so the component stays a single file.
 */

const ChevronUpIcon = ({ className }: { className: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    className={`shrink-0 text-icon ${className}`}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.6"
    viewBox="0 0 12 8"
  >
    <path d="M1 7 6 2l5 5" />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    className="h-4 w-3.5 shrink-0 text-icon"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth="1.2"
    viewBox="0 0 14 16"
  >
    <circle cx="7" cy="8" r="2.6" />
    <path d="M7 1.4v1.8M7 12.8v1.8M1.4 8h1.8M10.8 8h1.8M3.1 4.1l1.3 1.3M9.6 10.6l1.3 1.3M10.9 4.1 9.6 5.4M4.4 10.6l-1.3 1.3" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    className="h-[15px] w-[15px] shrink-0 text-icon"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth="1.2"
    viewBox="0 0 15 15"
  >
    <circle cx="7.5" cy="7.5" r="6.5" />
    <path d="M7.5 6.8v3.4" />
    <circle cx="7.5" cy="4.7" fill="currentColor" r="0.7" stroke="none" />
  </svg>
);

interface SectionRowProps {
  label: string;
  size: "sm" | "md";
}

const SectionRow = ({ label, size }: SectionRowProps): JSX.Element => {
  const isLarge = size === "md";

  return (
    <div className="flex items-center gap-2">
      <ChevronUpIcon className={isLarge ? "h-2 w-3" : "h-[5px] w-2"} />
      <span
        className={`font-primary-bold ${
          isLarge ? "text-xs text-font" : "text-2xs text-font-subtle"
        }`}
      >
        {label}
      </span>
    </div>
  );
};

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => (
  <div>
    <div className="flex items-center gap-3">
      <label className="font-primary-bold text-2xs text-font-subtle" htmlFor={id}>
        {label}
      </label>
      <InfoIcon />
    </div>
    <input
      className="mt-3 h-9 w-full rounded border border-border bg-background-input px-2 font-primary text-2xs text-font-subtlest placeholder:text-font-subtlest"
      id={id}
      placeholder={placeholder}
      readOnly
      type="text"
    />
  </div>
);

const CardButton = ({ label }: { label: string }): JSX.Element => (
  <button
    className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-[var(--Neutral0)] hover:bg-[var(--Orange900)] active:bg-[var(--Orange1000)]"
    type="button"
  >
    {label}
  </button>
);

export const TestCard = (): JSX.Element => (
  <div
    className="min-h-[508px] w-[254px] rounded-md border border-border bg-elevation-surface px-5 py-5 font-primary text-xs text-font"
    id="testElem"
  >
    <div className="flex items-center justify-between gap-3">
      <span className="font-primary-bold text-xs text-font">UI magician Agent</span>
      <GearIcon />
    </div>

    <div className="mt-[18px]">
      <SectionRow label="From entire frame to a singl..." size="sm" />
    </div>

    <div className="mt-[76px]">
      <SectionRow label="Add New Design" size="md" />
    </div>

    <div className="mt-7">
      <Field
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
    </div>

    <div className="mt-3">
      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />
    </div>

    <div className="mt-6 flex gap-4 pl-6">
      <CardButton label="Awesome" />
      <CardButton label="Prepare" />
    </div>

    <p className="mt-12 font-primary-bold text-xs text-font-subtle">Recent Breakdowns</p>
  </div>
);
