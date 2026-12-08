/**
 * TestCard — a static reproduction of the Figma frame "Test Page - Simple
 * (FOR TESTING)", node 2-2. Self-contained: no props, no state, no behaviour.
 *
 * The `dark` class on the root is deliberate: the frame is a fixed dark panel,
 * so the app's semantic colour tokens resolve to their dark values here
 * whatever theme is otherwise active.
 */

const GEAR_TEETH_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

interface IconProps {
  className?: string;
}

const ChevronUpIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 12 8"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 15 15" className={className} aria-hidden="true">
    <circle
      cx="7.5"
      cy="7.5"
      r="6.75"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="7.5" cy="4.4" r="0.9" fill="currentColor" />
    <path
      d="M7.5 6.6v4.4"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const GearIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 14 14" className={className} aria-hidden="true">
    <circle
      cx="7"
      cy="7"
      r="4.1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <circle cx="7" cy="7" r="1.4" fill="currentColor" />
    {GEAR_TEETH_ANGLES.map((angle) => (
      <line
        key={angle}
        x1="7"
        y1="1.5"
        x2="7"
        y2="3.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        transform={`rotate(${angle} 7 7)`}
      />
    ))}
  </svg>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="dark flex min-h-[508px] w-[254px] flex-col bg-elevation-surface p-5 font-primary text-2xs text-font"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-xs">UI magician Agent</h1>
      <GearIcon className="h-4 w-[14px] shrink-0" />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-font-subtle" />
      <span className="min-w-0 truncate font-primary-bold text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <h2 className="mt-16 flex items-center gap-1.5 font-primary-bold text-xs text-font-subtle">
      <ChevronUpIcon className="h-2 w-3 shrink-0" />
      Add New Design
    </h2>

    <div className="mt-7 flex items-center gap-2 font-primary-bold text-font-subtle">
      <label htmlFor="testElem-access-token">Personal Access Token</label>
      <InfoIcon className="h-[15px] w-[15px] shrink-0" />
    </div>
    <input
      id="testElem-access-token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-border-bold bg-background-input px-[18px] font-primary-bold text-font-subtle placeholder:text-font-subtlest"
    />

    <div className="mt-3 flex items-center gap-2 font-primary-bold text-font-subtle">
      <label htmlFor="testElem-design-url">Design URL</label>
      <InfoIcon className="h-[15px] w-[15px] shrink-0" />
    </div>
    <input
      id="testElem-design-url"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-9 w-full border-2 border-border-bold bg-background-input px-[18px] font-primary-bold text-font-subtle placeholder:text-font-subtlest"
    />

    {/* The frame's burnt-orange button fill has no semantic equivalent, so it
        uses the nearest declared token rather than a raw hex. */}
    <div className="mt-5 flex justify-end gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-font-subtlest"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-font-subtlest"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-12 font-primary-bold text-xs">Recent Breakdowns</h2>
  </div>
);
