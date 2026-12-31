/**
 * TestCard — a self-contained, prop-less panel rendered from a Figma frame.
 *
 * It is a visual smoke test of the design-to-preview path: the markup is
 * presentational only (no state, no handlers, no data), and it is not wired
 * into any route of the app.
 */

function GearIcon() {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      fill="none"
      height="16"
      viewBox="0 0 24 24"
      width="14"
    >
      <path
        d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6h.09A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function ChevronUpSmall() {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      fill="none"
      height="5"
      viewBox="0 0 8 5"
      width="8"
    >
      <path
        d="M1 4 4 1l3 3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function ChevronUpLarge() {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      fill="none"
      height="8"
      viewBox="0 0 12 8"
      width="12"
    >
      <path
        d="M1.5 6.5 6 2l4.5 4.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      fill="none"
      height="15"
      viewBox="0 0 15 15"
      width="15"
    >
      <circle cx="7.5" cy="7.5" r="6.6" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M7.5 6.9v3.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
      <circle cx="7.5" cy="4.8" fill="currentColor" r="0.9" />
    </svg>
  );
}

export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[var(--DarkNeutral0)] px-5 pb-[62px] pt-5 font-primary text-[11.5px] leading-[14px] text-[var(--Neutral400)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-[13.5px] leading-[16px] text-[var(--Neutral400)]">
          UI magician Agent
        </h2>
        <span className="text-[var(--Neutral400)]">
          <GearIcon />
        </span>
      </div>

      <div className="mt-[18px] flex items-center gap-2 text-[var(--Neutral500)]">
        <ChevronUpSmall />
        <span className="min-w-0 truncate">From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <span className="text-[var(--Neutral500)]">
          <ChevronUpLarge />
        </span>
        <h3 className="text-[13.5px] leading-[16px] text-[var(--Neutral400)]">
          Add New Design
        </h3>
      </div>

      <div className="mt-[28px] flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="testElem-personal-access-token">
            Personal Access Token
          </label>
          <span className="text-[var(--Neutral400)]">
            <InfoIcon />
          </span>
        </div>
        <input
          className="h-[36px] w-full rounded-none border-2 border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-3 text-[11.5px] text-[var(--Neutral400)] placeholder:text-[var(--Neutral700)]"
          id="testElem-personal-access-token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
      </div>

      <div className="mt-[11px] flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="testElem-design-url">Design URL</label>
          <span className="text-[var(--Neutral400)]">
            <InfoIcon />
          </span>
        </div>
        <input
          className="h-[37px] w-full rounded-none border-2 border-[var(--Neutral500)] bg-[var(--DarkNeutral200)] px-3 text-[10.5px] text-[var(--Neutral400)] placeholder:text-[var(--Neutral700)]"
          id="testElem-design-url"
          placeholder="https://www.figma.com/file/:"
        />
      </div>

      <div className="mt-[21px] flex justify-center gap-[17px]">
        <button
          className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] text-[11.5px] text-[var(--Neutral600)]"
          type="button"
        >
          Awesome
        </button>
        <button
          className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] text-[11.5px] text-[var(--Neutral600)]"
          type="button"
        >
          Prepare
        </button>
      </div>

      <h3 className="mt-[48px] text-[13.5px] leading-[16px] text-[var(--Neutral400)]">
        Recent Breakdowns
      </h3>
    </div>
  );
}

export default TestCard;
