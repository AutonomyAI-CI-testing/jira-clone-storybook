/**
 * The "UI magician Agent" panel from the attached Figma frame, rebuilt as a
 * self-contained smoke-test card: no props, no state, no data.
 *
 * Every colour comes from the repo's design tokens — the root carries the
 * `dark` theme class, so the semantic classes below resolve to their dark
 * values. The one exception is the button fill: no semantic token covers the
 * frame's burnt orange, so it uses the nearest declared primitive,
 * `--Orange800`.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="dark flex w-[254px] flex-col bg-elevation-surface-sunken p-5 font-primary text-font"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-primary-bold text-xs">UI magician Agent</span>
        <GearIcon />
      </div>

      {/* Collapsed description */}
      <div className="mt-4 flex items-center gap-2 text-font-subtlest">
        <ChevronIcon className="h-[5px] w-2 shrink-0" />
        <span className="truncate text-2xs">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-20 flex items-center gap-2">
        <ChevronIcon className="h-2 w-3 shrink-0" />
        <span className="font-primary-bold text-xs">Add New Design</span>
      </div>

      {/* Personal Access Token */}
      <label
        htmlFor="test-card-token"
        className="mt-7 flex items-center gap-2 text-font-subtle"
      >
        <span className="font-primary-bold text-2xs">
          Personal Access Token
        </span>
        <InfoIcon />
      </label>
      <input
        id="test-card-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 w-full border border-border-bold bg-background-input px-5 py-2.5 text-2xs text-font placeholder:text-font-subtlest"
      />

      {/* Design URL */}
      <label
        htmlFor="test-card-url"
        className="mt-3 flex items-center gap-2 text-font-subtle"
      >
        <span className="font-primary-bold text-2xs">Design URL</span>
        <InfoIcon />
      </label>
      <input
        id="test-card-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-3 w-full border-2 border-border-bold bg-background-input px-5 py-2.5 text-2xs text-font placeholder:text-font-subtlest"
      />

      {/* Actions */}
      <div className="mt-5 flex justify-center gap-4">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      {/* Footer heading */}
      <div className="mt-12 font-primary-bold text-xs">Recent Breakdowns</div>
    </div>
  );
};

const ActionButton = ({ children }: { children: string }) => {
  return (
    <button
      type="button"
      className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-font-subtlest"
    >
      {children}
    </button>
  );
};

const ChevronIcon = ({ className }: { className: string }) => {
  return (
    <svg
      viewBox="0 0 12 8"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1 6.5 6 1.5l5 5" />
    </svg>
  );
};

const InfoIcon = () => {
  return (
    <svg
      viewBox="0 0 15 15"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className="size-[15px] shrink-0"
    >
      <circle cx="7.5" cy="7.5" r="6.75" />
      <path d="M7.5 6.9v3.7" strokeLinecap="round" />
      <circle cx="7.5" cy="4.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
};

const GearIcon = () => {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-3.5 shrink-0"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
};
