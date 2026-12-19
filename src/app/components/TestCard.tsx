/**
 * TestCard — a self-contained rendering of the "UI magician Agent" Figma frame.
 *
 * Smoke test: no props, no state, no interactivity. The two fields are read-only
 * and the two buttons are presentational.
 *
 * Colour note: the frame's palette (black, #272822, #843a17) has no counterpart
 * among the repo's semantic theme tokens, so the literals below are used
 * deliberately rather than a missing token.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-black pb-[62px] font-primary text-2xs text-[#737470]"
  >
    <div className="h-[9px] w-full bg-[#0d0d0d]" />

    <div className="flex flex-col px-5 pt-[11px]">
      <div className="flex items-center justify-between">
        <h1 className="text-xs text-[#b5b5b5]">UI magician Agent</h1>
        <GearIcon className="h-4 w-[14px] text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
        <ChevronUp className="h-[5px] w-2" />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[75px] flex items-center gap-[9px] text-xs text-[#b2b2b1]">
        <ChevronUp className="h-2 w-3" />
        <span>Add New Design</span>
      </div>

      <div className="mt-[28px] flex flex-col gap-[11px]">
        {FIELDS.map((field) => (
          <Field key={field.id} {...field} />
        ))}
      </div>

      <div className="mt-[22px] flex gap-[17px]">
        {ACTIONS.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-border-brand"
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="mt-[47px] text-xs text-[#b0b0b0]">Recent Breakdowns</h2>
    </div>
  </div>
);

/** A bordered field box: its label row, then the read-only value. */
const Field = ({ id, label, value, borderClassName }: FieldProps): JSX.Element => (
  <div className="flex flex-col">
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-[#a4a4a3]">
        {label}
      </label>
      <InfoIcon className="h-[15px] w-[15px] text-[#a4a4a3]" />
    </div>
    <input
      id={id}
      readOnly
      value={value}
      className={`mt-[10px] h-[36px] w-full bg-[#272822] px-[19px] text-inherit outline-none ${borderClassName}`}
    />
  </div>
);

const ChevronUp = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

/** The two fields of the frame, in order. */
const FIELDS: FieldProps[] = [
  {
    id: "test-card-token",
    label: "Personal Access Token",
    value: "figd_xxxxxxxxxxxxxxxxxx",
    borderClassName: "border border-[#a5adad]",
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    value: "https://www.figma.com/file/:",
    borderClassName: "border-2 border-[#929291]",
  },
];

/** The frame's two action buttons, left to right. */
const ACTIONS: readonly string[] = ["Awesome", "Prepare"];

interface FieldProps {
  id: string;
  label: string;
  value: string;
  /** The frame draws the Design URL box with a heavier border than the token box. */
  borderClassName: string;
}

interface IconProps {
  className?: string;
}
