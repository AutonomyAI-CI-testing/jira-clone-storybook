import { Button } from "./button/button";

// Smoke-test component: a self-contained card laid out from the "UI magician
// Agent" Figma frame. It takes no props and holds no state, so the root carries
// the dark theme class itself — the tokens below then resolve to their dark
// steps and the panel reads dark wherever it is rendered.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark flex w-[254px] flex-col bg-elevation-surface-sunken p-5 pb-16 font-primary text-font"
  >
    <div className="flex items-center justify-between gap-2">
      <h1 className="truncate font-primary-bold text-xs">UI magician Agent</h1>
      <button
        type="button"
        aria-label="Settings"
        className="shrink-0 rounded p-1 text-icon flex-center hover:bg-background-neutral"
      >
        <SettingsIcon />
      </button>
    </div>

    <p className="mt-3 flex min-w-0 items-center gap-2">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-icon" />
      <span className="truncate text-2xs text-font-subtle">
        From entire frame to a single component
      </span>
    </p>

    <h2 className="mt-20 flex items-center gap-2 font-primary-bold text-xs text-font-subtle">
      <ChevronUpIcon className="h-2 w-3 shrink-0 text-icon" />
      Add New Design
    </h2>

    <div className="mt-6 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-access-token"
          className="text-2xs text-font-subtlest"
        >
          Personal Access Token
        </label>
        <InfoIcon />
      </div>
      <input
        id="test-card-access-token"
        name="accessToken"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="w-full rounded-md border-none bg-background-input p-3 text-2xs text-font placeholder:text-font-subtlest"
      />
    </div>

    <div className="mt-6 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-design-url"
          className="text-2xs text-font-subtlest"
        >
          Design URL
        </label>
        <InfoIcon />
      </div>
      <input
        id="test-card-design-url"
        name="designUrl"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="w-full rounded-md border-none bg-background-input p-3 text-2xs text-font placeholder:text-font-subtlest"
      />
    </div>

    <div className="mt-6 flex items-center gap-4">
      <Button
        color="warning"
        variant="subtlest"
        className="w-[85px] py-2 text-2xs"
      >
        Awesome
      </Button>
      <Button
        color="warning"
        variant="subtlest"
        className="w-[85px] py-2 text-2xs"
      >
        Prepare
      </Button>
    </div>

    <h2 className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </h2>
  </div>
);

const SettingsIcon = (): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-[14px]"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    className="h-[15px] w-[15px] shrink-0 text-icon"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7v4.5" />
    <path d="M8 4.6h.01" />
  </svg>
);

interface IconProps {
  className?: string;
}
