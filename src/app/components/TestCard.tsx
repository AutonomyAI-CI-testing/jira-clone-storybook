import cx from "classix";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[var(--DarkNeutral-100)] p-5 font-primary text-[var(--DarkNeutral900)]"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <GearGlyph />
    </div>

    <div className="mt-4 flex items-center gap-2 text-[var(--DarkNeutral700)]">
      <ChevronGlyph direction="down" />
      <span className="min-w-0 truncate font-primary-bold text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-16 flex flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <ChevronGlyph direction="up" />
        <span className="font-primary-bold text-xs">Add New Design</span>
      </div>

      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />

      <Field
        highlighted
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />

      <div className="mt-3 flex justify-end gap-4">
        {["Awesome", "Prepare"].map((label) => (
          <button
            key={label}
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-[var(--DarkNeutral700)]"
            type="button"
          >
            {label}
          </button>
        ))}
      </div>
    </div>

    <p className="mt-12 font-primary-bold text-xs">Recent Breakdowns</p>
  </div>
);

const Field = ({ label, placeholder, highlighted = false }: FieldProps) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2.5 text-[var(--DarkNeutral800)]">
      <span className="font-primary-bold text-2xs">{label}</span>
      <InfoGlyph />
    </div>

    <input
      aria-label={label}
      className={cx(
        "w-full bg-[var(--DarkNeutral200)] px-[19px] py-[11px] text-2xs text-[var(--DarkNeutral600)] outline-none placeholder:text-[var(--DarkNeutral600)]",
        highlighted
          ? "border-2 border-[var(--DarkNeutral700)]"
          : "border border-[var(--DarkNeutral800)]"
      )}
      placeholder={placeholder}
      readOnly
      type="text"
    />
  </div>
);

const ChevronGlyph = ({ direction }: ChevronProps) => {
  const isUp = direction === "up";

  return (
    <svg
      aria-hidden="true"
      className={cx("shrink-0", isUp ? "h-2 w-3" : "h-[5px] w-2")}
      fill="none"
      viewBox="0 0 8 5"
    >
      <path
        d={isUp ? "M0.5 4.5 4 1 7.5 4.5" : "M0.5 0.5 4 4 7.5 0.5"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
};

const InfoGlyph = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height="15"
    viewBox="0 0 15 15"
    width="15"
  >
    <circle cx="7.5" cy="7.5" r="7" stroke="currentColor" />
    <path d="M7.5 6.75V11" stroke="currentColor" strokeLinecap="round" />
    <circle cx="7.5" cy="4.25" fill="currentColor" r="0.9" />
  </svg>
);

const GearGlyph = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height="16"
    viewBox="0 0 24 24"
    width="14"
  >
    <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6h.09A1.7 1.7 0 0 0 10.1 3.05V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.1 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  </svg>
);

interface FieldProps {
  label: string;
  placeholder: string;
  highlighted?: boolean;
}

interface ChevronProps {
  direction: "up" | "down";
}
