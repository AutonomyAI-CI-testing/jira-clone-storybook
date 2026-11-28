import cx from "classix";

// Shared class strings, so the same styling is not repeated per element.
const headingClass =
  "text-[13.5px] leading-[16px] text-[color:var(--Neutral400)]";
const fieldLabelClass =
  "text-[11.5px] leading-[14px] text-[color:var(--DarkNeutral800)]";
const fieldClass =
  "mt-3 h-9 w-[211px] bg-[var(--DarkNeutral200)] px-5 text-[11.5px] text-[color:var(--Neutral600)] placeholder:text-[color:var(--Neutral600)]";
const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[var(--Orange800)] text-[11.5px] leading-[14px] text-[color:var(--Neutral600)]";

const CaretUp = ({ size }: { size: number }) => (
  <svg
    aria-hidden="true"
    className="shrink-0 text-[color:var(--Neutral400)]"
    fill="none"
    height={size * 0.7}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 12 8"
    width={size}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0 text-[color:var(--DarkNeutral800)]"
    fill="none"
    height="15"
    stroke="currentColor"
    strokeWidth="1.2"
    viewBox="0 0 16 16"
    width="15"
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7.2v4" strokeLinecap="round" />
    <circle cx="8" cy="4.8" fill="currentColor" r="0.9" stroke="none" />
  </svg>
);

const SettingsIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0 text-[color:var(--DarkNeutral800)]"
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    width="14"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export const TestCard = () => (
  <div
    className="w-[254px] bg-[var(--DarkNeutral-100)] px-5 pb-[62px] pt-5 font-primary"
    id="testElem"
  >
    <div className="flex items-start justify-between">
      <h1 className={headingClass}>UI magician Agent</h1>
      <SettingsIcon />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <CaretUp size={8} />
      <p className="min-w-0 truncate text-[11.5px] leading-[14px] text-[color:var(--Neutral500)]">
        From entire frame to a single design
      </p>
    </div>

    <div className="mt-20 flex items-center gap-1.5">
      <CaretUp size={12} />
      <h2 className={headingClass}>Add New Design</h2>
    </div>

    <div className="mt-7 flex items-center gap-4">
      <label className={fieldLabelClass} htmlFor="test-card-token">
        Personal Access Token
      </label>
      <InfoIcon />
    </div>
    <input
      className={cx(fieldClass, "border border-[color:var(--DarkNeutral800)]")}
      id="test-card-token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      type="text"
    />

    <div className="mt-3 flex items-center gap-4">
      <label className={fieldLabelClass} htmlFor="test-card-design-url">
        Design URL
      </label>
      <InfoIcon />
    </div>
    <input
      className={cx(fieldClass, "border-2 border-[color:var(--Neutral500)]")}
      id="test-card-design-url"
      placeholder="https://www.figma.com/file/:"
      type="text"
    />

    <div className="mt-5 flex gap-4">
      <button className={actionButtonClass} type="button">
        Awesome
      </button>
      <button className={actionButtonClass} type="button">
        Prepare
      </button>
    </div>

    <h2 className={cx("mt-12", headingClass)}>Recent Breakdowns</h2>
  </div>
);
