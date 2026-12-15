import cx from "classix";
import { FiBell, FiChevronDown, FiGlobe } from "react-icons/fi";
import { Button } from "@app/components/button/button";
import { Tooltip } from "@app/components/tooltip/tooltip";

/** Every control here belongs to the product this screen comes from, not to this app. */
const unavailableHint = "Not available in this demo screen";

export const SpacesHeader = (): JSX.Element => (
  <header className="flex w-full items-center justify-between border-b border-border bg-elevation-surface px-10 py-4">
    <a
      href="/spaces"
      className="flex items-center gap-3 rounded px-2 py-1 text-font hover:text-font-brand"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded bg-background-brand-bold font-primary-black text-base text-font-inverse">
        S
      </span>
      <span className="font-primary-black text-sm uppercase tracking-[0.28em]">
        SuddenlySpaces
      </span>
    </a>

    <nav className="flex items-center gap-2">
      <Tooltip title={unavailableHint}>
        <button
          type="button"
          disabled
          className="rounded px-4 py-2 font-primary-bold text-sm text-font disabled:cursor-not-allowed disabled:text-font-disabled"
        >
          Switch to Tenant
        </button>
      </Tooltip>

      <Tooltip title={unavailableHint}>
        <Button color="neutral" variant="contained" disabled className="px-6 py-2.5">
          List Your Space
        </Button>
      </Tooltip>

      <Tooltip title={unavailableHint}>
        <button
          type="button"
          disabled
          className="flex items-center gap-1.5 rounded px-2 py-2 font-primary-bold text-sm text-font disabled:cursor-not-allowed disabled:text-font-disabled"
        >
          <FiGlobe size={16} aria-hidden="true" />
          EN
        </button>
      </Tooltip>

      <Tooltip title={unavailableHint}>
        <button
          type="button"
          disabled
          aria-label="Notifications, 2 unread"
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-icon disabled:cursor-not-allowed disabled:text-font-disabled"
        >
          <FiBell size={20} />
          <span
            aria-hidden="true"
            className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-background-danger-bold px-1 font-primary-bold text-2xs text-font-inverse"
          >
            2
          </span>
        </button>
      </Tooltip>

      <Tooltip title={unavailableHint}>
        <button
          type="button"
          disabled
          className={cx(
            "flex items-center gap-2 rounded-full py-1 pl-1 pr-2",
            "disabled:cursor-not-allowed disabled:opacity-60"
          )}
        >
          <img
            src="/images/spaces/avatar.png"
            alt=""
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="font-primary-bold text-sm text-font">Natalia K.</span>
          <FiChevronDown size={16} className="text-icon-subtle" aria-hidden="true" />
        </button>
      </Tooltip>
    </nav>
  </header>
);
