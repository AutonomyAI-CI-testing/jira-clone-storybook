/**
 * TestCard — a static, self-contained reproduction of the "UI magician Agent"
 * panel from the Test Page Figma frame.
 *
 * Smoke test only: it accepts no props, holds no state and does nothing on
 * interaction. No route renders it; it is shown as a single Storybook story.
 *
 * Colours come from the repo's semantic tokens, resolved against the dark theme
 * by the `dark` class on the root. The one literal is the button fill — the
 * palette has no rust/brown token (its nearest, --Orange800, is a visibly
 * different shade).
 */

function ChevronUp({
  width,
  height,
  className,
}: {
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 12 8"
      fill="none"
      className={className}
    >
      <path
        d="M1 6.5 6 1.5l5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 text-font-subtle"
    >
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M19.1 4.9l-1.9 1.9M6.8 17.2l-1.9 1.9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      className="shrink-0 text-font-subtle"
    >
      <circle cx="8" cy="8" r="6.9" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="4.8" r="0.95" fill="currentColor" />
      <path
        d="M8 7.3v4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  /** The frame gives the second field a heavier outline than the first. */
  emphasised?: boolean;
  className?: string;
}

function Field({
  id,
  label,
  placeholder,
  emphasised = false,
  className,
}: FieldProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className="font-primary-bold text-2xs text-font-subtle"
        >
          {label}
        </label>
        <InfoIcon />
      </div>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        className={`mt-3 w-full rounded-none bg-elevation-surface-overlay px-[19px] py-[11px] font-primary text-2xs text-font placeholder:text-font-subtlest focus-visible:outline-none ${
          emphasised
            ? "border-2 border-border-bold"
            : "border border-border-bold"
        }`}
      />
    </div>
  );
}

function ActionButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-font-subtle"
    >
      {children}
    </button>
  );
}

export function TestCard() {
  return (
    <div
      id="testElem"
      className="dark flex min-h-[508px] w-[254px] flex-col bg-black px-5 pb-8 pt-5 font-primary text-font"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-primary-bold text-xs text-font">
          UI magician Agent
        </h2>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUp width={8} height={5} className="text-font-subtle" />
        <span className="font-primary-bold text-2xs text-font-subtle">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <ChevronUp width={12} height={8} className="text-font-subtle" />
        <h3 className="font-primary-bold text-xs text-font">Add New Design</h3>
      </div>

      <Field
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-7"
      />

      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        emphasised
        className="mt-[11px]"
      />

      <div className="mt-[22px] flex gap-[17px]">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      <h3 className="mt-[47px] font-primary-bold text-xs text-font">
        Recent Breakdowns
      </h3>
    </div>
  );
}

export default TestCard;
