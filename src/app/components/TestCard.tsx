import cx from "classix";

const buttonClass =
  "flex h-9 w-[85px] items-center justify-center rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-font";

/**
 * Static reproduction of the "UI magician Agent" frame from Figma (node 2-2).
 *
 * Deliberately self-contained: no props, no state, no handlers. Spacing, colour
 * and type approximate the frame rather than matching it, and the frame's Inter
 * is rendered with the repo's own font families.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="dark flex min-h-[508px] w-[254px] flex-col bg-elevation-surface p-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <svg
        aria-hidden="true"
        className="h-4 w-3.5 shrink-0 text-font-subtle"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth={1.2}
        viewBox="0 0 14 16"
      >
        <circle cx="7" cy="8" r="2.4" />
        <path d="M7 1.6v2M7 12.4v2M1.6 8h2M10.4 8h2M3.2 4.2l1.4 1.4M9.4 10.4l1.4 1.4M3.2 11.8l1.4-1.4M9.4 5.6l1.4-1.4" />
      </svg>
    </div>

    <div className="mt-4 flex items-center gap-2">
      <ChevronGlyph height={5} width={8} />
      <span className="truncate font-primary text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <ChevronGlyph height={8} width={12} />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <Field
      className="mt-7"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />
    <Field
      className="mt-3"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
    />

    <div className="mt-5 flex gap-4 pl-6">
      <button className={buttonClass} type="button">
        Awesome
      </button>
      <button className={buttonClass} type="button">
        Prepare
      </button>
    </div>

    <span className="mt-12 font-primary-bold text-xs">Recent Breakdowns</span>
  </div>
);

interface FieldProps {
  className?: string;
  label: string;
  placeholder: string;
}

const Field = ({ className, label, placeholder }: FieldProps) => (
  <div className={cx("flex flex-col gap-3", className)}>
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-2xs text-font-subtle">
        {label}
      </span>
      <InfoGlyph />
    </div>
    <input
      aria-label={label}
      className="h-9 w-full border border-border-bold bg-elevation-surface-raised px-4 text-2xs text-font placeholder:text-font-subtlest"
      placeholder={placeholder}
      readOnly
    />
  </div>
);

interface ChevronGlyphProps {
  height: number;
  width: number;
}

const ChevronGlyph = ({ height, width }: ChevronGlyphProps) => (
  <svg
    aria-hidden="true"
    className="shrink-0 text-font-subtle"
    fill="none"
    height={height}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.5}
    viewBox="0 0 12 8"
    width={width}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoGlyph = () => (
  <svg
    aria-hidden="true"
    className="h-[15px] w-[15px] shrink-0 text-font-subtle"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth={1.2}
    viewBox="0 0 15 15"
  >
    <circle cx="7.5" cy="7.5" r="6.8" />
    <path d="M7.5 7.2v4" />
    <circle cx="7.5" cy="4.5" fill="currentColor" r="0.8" stroke="none" />
  </svg>
);
