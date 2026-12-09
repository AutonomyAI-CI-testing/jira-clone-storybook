import cx from "classix";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 * Presentational only: no props, no state, nothing in it is operable.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[color:var(--DarkNeutral0)] px-5 py-5 font-primary text-[color:var(--DarkNeutral900)]"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-4 text-[color:var(--DarkNeutral900)]">
        UI magician Agent
      </h2>
      <GearGlyph />
    </div>

    <div className="mt-[18px] flex items-center gap-2 pl-1">
      <ChevronUpGlyph className="h-[5px] w-2" />
      <span className="text-[11.5px] leading-[14px] text-[color:var(--DarkNeutral700)]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <ChevronUpGlyph className="h-2 w-3" color="var(--DarkNeutral900)" />
      <h3 className="font-primary-bold text-[13.5px] leading-4 text-[color:var(--DarkNeutral900)]">
        Add New Design
      </h3>
    </div>

    <LabelRow
      className="mt-3"
      label="Personal Access Token"
      labelClassName="text-[color:var(--DarkNeutral800)]"
    />
    <Field
      className="h-9 border border-[color:var(--DarkNeutral800)]"
      text="figd_xxxxxxxxxxxxxxxxxx"
      textClassName="text-[11.5px] text-[color:var(--DarkNeutral600)]"
    />

    <LabelRow
      className="mt-[11px]"
      label="Design URL"
      labelClassName="text-[color:var(--DarkNeutral800)]"
    />
    <Field
      className="h-[37px] border-2 border-[color:var(--DarkNeutral700)]"
      text="https://www.figma.com/file/:"
      textClassName="text-[10.5px] text-[color:var(--DarkNeutral600)]"
    />

    <div className="mt-[22px] flex justify-center gap-4">
      <ActionButton label="Awesome" />
      <ActionButton label="Prepare" />
    </div>

    <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-4 text-[color:var(--DarkNeutral900)]">
      Recent Breakdowns
    </h3>
  </div>
);

interface GlyphProps {
  className?: string;
  color?: string;
}

const ChevronUpGlyph = ({
  className = "",
  color = "var(--DarkNeutral700)",
}: GlyphProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 8 5"
    fill="none"
    className={cx("shrink-0", className)}
  >
    <path
      d="M1 4 4 1l3 3"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GearGlyph = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    className="h-4 w-3.5 shrink-0"
    stroke="var(--DarkNeutral900)"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoGlyph = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    className="h-[15px] w-[15px] shrink-0"
  >
    <circle
      cx="8"
      cy="8"
      r="7.25"
      stroke="var(--DarkNeutral800)"
      strokeWidth="1.5"
    />
    <path
      d="M8 7.25v4"
      stroke="var(--DarkNeutral800)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.75" r="0.9" fill="var(--DarkNeutral800)" />
  </svg>
);

interface LabelRowProps {
  label: string;
  className: string;
  labelClassName: string;
}

const LabelRow = ({ label, className, labelClassName }: LabelRowProps) => (
  <div className={cx("flex items-center gap-2", className)}>
    <span className={cx("text-[11.5px] leading-[14px]", labelClassName)}>
      {label}
    </span>
    <InfoGlyph />
  </div>
);

interface FieldProps {
  text: string;
  className: string;
  textClassName: string;
}

const Field = ({ text, className, textClassName }: FieldProps) => (
  <div
    className={cx(
      "mt-1.5 flex items-center bg-[color:var(--DarkNeutral200)] px-[19px]",
      className
    )}
  >
    <span className={cx("leading-[14px]", textClassName)}>{text}</span>
  </div>
);

const ActionButton = ({ label }: { label: string }) => (
  <span className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[color:var(--Orange800)] text-[11.5px] leading-[14px] text-[color:var(--DarkNeutral700)]">
    {label}
  </span>
);
