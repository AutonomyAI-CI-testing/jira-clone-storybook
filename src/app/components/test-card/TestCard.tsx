import type { ReactElement, ReactNode } from "react";

/**
 * Standalone card rebuilt from the "UI magician Agent" Figma frame.
 * Self-contained: no props, no data, no state.
 */

const GEAR_PATH =
  "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z";

function Icon({ className, children }: IconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

function ChevronUpIcon({ className }: IconProps): ReactElement {
  return (
    <Icon className={className}>
      <path d="m18 15-6-6-6 6" />
    </Icon>
  );
}

function InfoIcon({ className }: IconProps): ReactElement {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </Icon>
  );
}

export function TestCard(): ReactElement {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#000000] px-5 py-5 [font-family:Inter,sans-serif]"
    >
      {/* Title row */}
      <div className="flex items-center justify-between">
        <h2 className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <Icon className="h-4 w-[14px] text-[#b5b5b5]">
          <path d={GEAR_PATH} />
          <circle cx="12" cy="12" r="3" />
        </Icon>
      </div>

      {/* Collapsed summary row */}
      <div className="mt-4 flex items-center gap-2">
        <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-[#8b9291]" />
        <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Blank band, as in the frame */}
      <div className="h-20" aria-hidden="true" />

      {/* Add New Design */}
      <div className="flex items-center gap-2">
        <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
        <h3 className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      {/* Personal Access Token */}
      <div className="mt-7">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testElem-token"
            className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]" />
        </div>
        <input
          id="testElem-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-[36px] w-full border border-[#a5adad] bg-[#272822] px-4 text-[11.5px] font-semibold leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
        />
      </div>

      {/* Design URL */}
      <div className="mt-3">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testElem-url"
            className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]" />
        </div>
        <input
          id="testElem-url"
          type="text"
          placeholder="https://www.figma.com/file/"
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-4 text-[10.5px] font-semibold leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
        />
      </div>

      {/* Actions */}
      <div className="ml-6 mt-5 flex gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <h3 className="mt-12 text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
}

interface IconProps {
  className?: string;
  children?: ReactNode;
}
