import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of a Figma frame: the "UI magician Agent" settings
 * panel. Self-contained by design - it takes no props, holds no state and
 * its controls are inert. Colours come from the palette variables declared
 * in `src/app/styles/app.css`, so the card looks the same under every theme.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[var(--DarkNeutral-100)] px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-[13.5px] leading-4 text-[color:var(--DarkNeutral900)]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Settings"
        className="flex cursor-pointer items-center rounded p-0.5 text-[color:var(--DarkNeutral900)]"
      >
        <FiSettings size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-3">
      <FiChevronUp
        size={12}
        aria-hidden="true"
        className="shrink-0 text-[color:var(--DarkNeutral700)]"
      />
      <p className="truncate text-[11.5px] leading-[14px] text-[color:var(--DarkNeutral700)]">
        From entire frame to a single component
      </p>
    </div>

    <div className="mt-[76px] flex items-center gap-3">
      <FiChevronUp
        size={14}
        aria-hidden="true"
        className="shrink-0 text-[color:var(--DarkNeutral900)]"
      />
      <h3 className="text-[13.5px] leading-4 text-[color:var(--DarkNeutral900)]">
        Add New Design
      </h3>
    </div>

    <div className="mt-7">
      <div className="flex items-center gap-2">
        <label
          htmlFor="testElem-token"
          className="text-[11.5px] leading-[14px] text-[color:var(--DarkNeutral800)]"
        >
          Personal Access Token
        </label>
        <FiInfo
          size={15}
          aria-hidden="true"
          className="shrink-0 text-[color:var(--DarkNeutral800)]"
        />
      </div>
      <input
        id="testElem-token"
        name="personalAccessToken"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[color:var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-3 text-[11.5px] leading-[14px] text-[color:var(--DarkNeutral900)] placeholder:text-[color:var(--DarkNeutral600)]"
      />
    </div>

    <div className="mt-3">
      <div className="flex items-center gap-2">
        <label
          htmlFor="testElem-design-url"
          className="text-[11.5px] leading-[14px] text-[color:var(--DarkNeutral800)]"
        >
          Design URL
        </label>
        <FiInfo
          size={15}
          aria-hidden="true"
          className="shrink-0 text-[color:var(--DarkNeutral800)]"
        />
      </div>
      <input
        id="testElem-design-url"
        name="designUrl"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full border-2 border-[color:var(--DarkNeutral700)] bg-[var(--DarkNeutral200)] px-3 text-[10.5px] leading-[13px] text-[color:var(--DarkNeutral900)] placeholder:text-[color:var(--DarkNeutral500)]"
      />
    </div>

    <div className="mt-5 flex gap-4 pl-6">
      <button
        type="button"
        className="h-10 w-[87px] cursor-pointer rounded bg-[var(--Orange800)] text-[11.5px] text-[color:var(--DarkNeutral700)]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-10 w-[87px] cursor-pointer rounded bg-[var(--Orange800)] text-[11.5px] text-[color:var(--DarkNeutral700)]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-11 text-[13.5px] leading-4 text-[color:var(--DarkNeutral900)]">
      Recent Breakdowns
    </h3>
  </div>
);
