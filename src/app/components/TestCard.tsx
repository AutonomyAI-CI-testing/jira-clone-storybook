/**
 * Smoke-test component: a static reproduction of the "UI magician Agent" panel
 * from the attached Figma frame. It takes no props, holds no state and is not
 * wired to anything — the two fields are real inputs carrying the frame's
 * placeholder text, and the two buttons are real buttons that do nothing.
 */

const ChevronUp = ({ className }: { className: string }): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    className="h-4 w-4 shrink-0"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="7" strokeWidth={1.2} />
    <path d="M8 7.2v4" strokeWidth={1.2} strokeLinecap="round" />
    <circle cx="8" cy="4.9" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58ZM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Z" />
  </svg>
);

export const TestCard = (): JSX.Element => (
  // `dark` scopes the semantic tokens below to their dark values, so the panel
  // keeps its dark palette whatever theme the surrounding page is using.
  <div
    id="testElem"
    className="dark flex w-[254px] flex-col bg-black px-5 pb-16 pt-5 font-primary text-font-subtle"
  >
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs">UI magician Agent</span>
      <button
        type="button"
        aria-label="Open settings"
        className="flex cursor-pointer items-center justify-center rounded text-font-subtle hover:text-font"
      >
        <GearIcon />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-3">
      <ChevronUp className="h-[5px] w-2 shrink-0" />
      <span className="truncate text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-3">
      <ChevronUp className="h-2 w-3 shrink-0" />
      <span className="text-xs">Add New Design</span>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <span className="text-2xs">Personal Access Token</span>
      <InfoIcon />
    </div>
    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full rounded border border-border-bold bg-elevation-surface-overlay px-3 text-2xs text-font-subtlest placeholder:text-font-subtlest"
    />

    <div className="mt-3 flex items-center gap-2">
      <span className="text-2xs">Design URL</span>
      <InfoIcon />
    </div>
    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/"
      className="mt-3 h-9 w-full rounded border-2 border-border-bold bg-elevation-surface-overlay px-3 text-2xs text-font-subtlest placeholder:text-font-subtlest"
    />

    <div className="mt-6 flex items-center justify-center gap-4">
      <button
        type="button"
        className="h-9 w-[85px] cursor-pointer rounded bg-[var(--Orange800)] text-2xs text-font-subtlest"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-9 w-[85px] cursor-pointer rounded bg-[var(--Orange800)] text-2xs text-font-subtlest"
      >
        Prepare
      </button>
    </div>

    <span className="mt-12 text-xs">Recent Breakdowns</span>
  </div>
);

export default TestCard;
