import cx from "classix";

/**
 * Static mock of the "UI magician Agent" panel from the Figma frame
 * (Test Page - Simple, node 2-2). Smoke test: no props, no behaviour,
 * approximate spacing/colour/typography. Colours come from the palette
 * custom properties declared in `styles/app.css`.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[var(--DarkNeutral-100)] px-5 pb-16 pt-5 font-primary text-xs text-[var(--DarkNeutral700)]"
  >
    <div className="flex items-center justify-between text-[var(--Neutral400)]">
      <h2 className="font-primary-bold text-sm">UI magician Agent</h2>
      <GearIcon />
    </div>

    <div className="mt-5 flex items-center gap-2">
      <ChevronUpIcon width={8} height={5} />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-20 flex items-center gap-2 text-[var(--Neutral400)]">
      <ChevronUpIcon />
      <h3 className="font-primary-bold text-sm">Add New Design</h3>
    </div>

    <FieldLabel label="Personal Access Token" />
    <div className={cx(FIELD_CLASS, "border border-[var(--Neutral400)]")}>
      figd_xxxxxxxxxxxxxxxxxx
    </div>

    <FieldLabel label="Design URL" />
    <div
      className={cx(
        FIELD_CLASS,
        "border-2 border-[var(--Neutral400)] text-2xs"
      )}
    >
      https://www.figma.com/file/:
    </div>

    <div className="mt-6 flex justify-center gap-4">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h3 className="mt-12 font-primary-bold text-sm text-[var(--Neutral400)]">
      Recent Breakdowns
    </h3>
  </div>
);

const FIELD_CLASS =
  "mt-3 flex h-9 items-center bg-[var(--DarkNeutral200)] px-3 text-[var(--DarkNeutral600)]";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-[var(--Neutral400)]";

const FieldLabel = ({ label }: { label: string }) => (
  <div className="mt-3 flex items-center gap-2">
    <span className="font-primary-bold">{label}</span>
    <InfoIcon />
  </div>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height={16}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
    width={14}
  >
    <circle cx={12} cy={12} r={3} />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({
  width = 12,
  height = 8,
}: {
  width?: number;
  height?: number;
}) => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height={height}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 12 8"
    width={width}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height={15}
    stroke="currentColor"
    strokeWidth={1.2}
    viewBox="0 0 16 16"
    width={15}
  >
    <circle cx={8} cy={8} r={6.5} />
    <path d="M8 7.4v3.9" strokeLinecap="round" />
    <path d="M8 5.1v.05" strokeLinecap="round" />
  </svg>
);

export default TestCard;
