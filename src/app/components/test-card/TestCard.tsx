/**
 * TestCard — a self-contained, propless reproduction of the "UI magician Agent"
 * Figma frame, used as an end-to-end smoke test of the design-to-component path.
 * It is not wired into any route; it renders in Storybook only.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-elevation-surface px-5 pb-14 pt-5 text-font"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-xs text-font-subtle">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Settings"
        className="rounded text-font-subtle hover:bg-background-neutral"
      >
        <GearIcon />
      </button>
    </div>

    <div className="mt-3 flex items-center gap-2 text-font-subtlest">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0" />
      <span className="truncate font-primary text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-16 flex items-center gap-2">
      <ChevronUpIcon className="h-2 w-3 shrink-0 text-font-subtle" />
      <span className="font-primary-bold text-xs text-font-subtle">
        Add New Design
      </span>
    </div>

    <Field
      htmlFor="testElem-token"
      label="Personal Access Token"
      hint="Where to find your Figma personal access token"
    >
      <input
        id="testElem-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="h-9 w-full border border-border bg-background-input px-3 font-primary text-2xs text-font-subtlest placeholder:text-font-subtlest"
      />
    </Field>

    <Field
      htmlFor="testElem-url"
      label="Design URL"
      hint="The link to the Figma file or frame you want to break down"
    >
      <input
        id="testElem-url"
        type="text"
        defaultValue="https://www.figma.com/file/:"
        className="h-9 w-full border-2 border-border-bold bg-background-input px-3 font-primary text-2xs text-font-subtlest"
      />
    </Field>

    <div className="mt-6 flex gap-3">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary text-2xs text-font-inverse"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary text-2xs text-font-inverse"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-auto font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </h3>
  </div>
);

interface FieldProps {
  htmlFor: string;
  label: string;
  hint: string;
  children: React.ReactNode;
}

const Field = ({ htmlFor, label, hint, children }: FieldProps): JSX.Element => (
  <div className="mt-6">
    <div className="mb-2 flex items-center gap-2">
      <label htmlFor={htmlFor} className="font-primary text-2xs text-font-subtle">
        {label}
      </label>
      <span role="img" aria-label={hint} title={hint} className="text-font-subtle">
        <InfoIcon />
      </span>
    </div>
    {children}
  </div>
);

const GearIcon = (): JSX.Element => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6h.09A1.65 1.65 0 0 0 10.6 3V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className }: { className?: string }): JSX.Element => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);
