import { FaChevronUp, FaCircleInfo, FaGear } from "react-icons/fa6";

/**
 * Static reproduction of the "UI magician Agent" panel.
 *
 * Self-contained by design: it takes no props, holds no state and is not wired
 * into any screen. The colours are raw palette steps rather than the semantic
 * layer, because the panel is one fixed dark surface with no equivalent in the
 * app's themes.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[var(--DarkNeutral100)] px-5 pb-8 pt-5 font-primary-light"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary text-[13.5px] leading-[16.34px] text-[color:var(--DarkNeutral900)]">
        UI magician Agent
      </span>
      <FaGear
        aria-hidden
        size={14}
        className="shrink-0 text-[color:var(--DarkNeutral900)]"
      />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FaChevronUp
        aria-hidden
        size={8}
        className="shrink-0 text-[color:var(--DarkNeutral700)]"
      />
      <span className="font-primary text-[11.5px] leading-[13.92px] text-[color:var(--DarkNeutral700)]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[60px]">
      <div className="flex items-center gap-2.5 py-3">
        <FaChevronUp
          aria-hidden
          size={12}
          className="shrink-0 text-[color:var(--DarkNeutral900)]"
        />
        <span className="font-primary text-[13.5px] leading-[16.34px] text-[color:var(--DarkNeutral900)]">
          Add New Design
        </span>
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-personal-access-token"
            className="font-primary text-[11.5px] leading-[13.92px] text-[color:var(--DarkNeutral800)]"
          >
            Personal Access Token
          </label>
          <FaCircleInfo
            aria-hidden
            size={15}
            className="shrink-0 text-[color:var(--DarkNeutral800)]"
          />
        </div>
        <input
          id="test-card-personal-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[color:var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-4 font-primary text-[11.5px] leading-[13.92px] text-[color:var(--DarkNeutral600)] placeholder:text-[color:var(--DarkNeutral600)]"
        />
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-design-url"
            className="font-primary text-[11.5px] leading-[13.92px] text-[color:var(--DarkNeutral800)]"
          >
            Design URL
          </label>
          <FaCircleInfo
            aria-hidden
            size={15}
            className="shrink-0 text-[color:var(--DarkNeutral800)]"
          />
        </div>
        <input
          id="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-9 w-full border-2 border-[color:var(--DarkNeutral700)] bg-[var(--DarkNeutral200)] px-4 font-primary text-[10.5px] leading-[12.71px] text-[color:var(--DarkNeutral600)] placeholder:text-[color:var(--DarkNeutral600)]"
        />
      </div>

      <div className="ml-6 mt-5 flex gap-4">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary text-[11.5px] leading-[13.92px] text-[color:var(--Neutral600)]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary text-[11.5px] leading-[13.92px] text-[color:var(--Neutral600)]"
        >
          Prepare
        </button>
      </div>
    </div>

    <span className="mt-12 font-primary text-[13.5px] leading-[16.34px] text-[color:var(--DarkNeutral900)]">
      Recent Breakdowns
    </span>
  </div>
);
