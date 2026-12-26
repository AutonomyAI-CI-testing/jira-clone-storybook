import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import cx from "classix";

/**
 * Static smoke-test card built from the "UI magician Agent" Figma frame.
 * Self-contained: no props, no state, no behaviour behind any control.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "flex min-h-[508px] w-[254px] flex-col px-5 pb-[62px] pt-5",
      "bg-[var(--DarkNeutral100)] font-primary"
    )}
  >
    {/* Title */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-sm text-[var(--DarkNeutral900)]">
        UI magician Agent
      </span>
      <FiSettings
        aria-hidden
        size={16}
        className="shrink-0 text-[var(--DarkNeutral900)]"
      />
    </div>

    {/* Collapsed summary */}
    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden
        size={12}
        className="shrink-0 text-[var(--Neutral500)]"
      />
      <span className="min-w-0 truncate font-primary-bold text-xs text-[var(--Neutral500)]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden
        size={14}
        className="shrink-0 text-[var(--DarkNeutral900)]"
      />
      <span className="font-primary-bold text-sm text-[var(--DarkNeutral900)]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[28px] flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="font-primary-bold text-xs text-[var(--Neutral500)]">
          Personal Access Token
        </span>
        <FiInfo
          aria-hidden
          size={14}
          className="shrink-0 text-[var(--Neutral500)]"
        />
      </div>
      <input
        readOnly
        aria-label="Personal Access Token"
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(
          "w-full border border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-3 py-2",
          "font-primary-bold text-xs text-[var(--DarkNeutral500)]"
        )}
      />
    </div>

    {/* Design URL */}
    <div className="mt-[11px] flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="font-primary-bold text-xs text-[var(--Neutral500)]">
          Design URL
        </span>
        <FiInfo
          aria-hidden
          size={14}
          className="shrink-0 text-[var(--Neutral500)]"
        />
      </div>
      <input
        readOnly
        aria-label="Design URL"
        defaultValue="https://www.figma.com/file/:"
        className={cx(
          "w-full border-2 border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-3 py-2",
          "font-primary-bold text-2xs text-[var(--DarkNeutral500)]"
        )}
      />
    </div>

    {/* Actions */}
    <div className="mt-[22px] flex gap-4">
      <button
        type="button"
        className={cx(
          "h-[37px] w-[85px] rounded",
          "bg-[#843a17] font-primary-bold text-xs text-[#8c8078]"
        )}
      >
        Awesome
      </button>
      <button
        type="button"
        className={cx(
          "h-[37px] w-[85px] rounded",
          "bg-[#843a17] font-primary-bold text-xs text-[#8c8078]"
        )}
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <span className="mt-[47px] font-primary-bold text-sm text-[var(--DarkNeutral900)]">
      Recent Breakdowns
    </span>
  </div>
);
