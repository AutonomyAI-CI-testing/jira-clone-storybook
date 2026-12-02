import type { SVGProps } from "react";

/**
 * Smoke-test component: a static recreation of the "UI magician Agent" Figma
 * panel. Self-contained — no props, no state, no data — because it exists to
 * prove a Figma frame can be turned into a rendering component, not to join the
 * design system.
 *
 * Colours are literal on purpose: the frame is a standalone dark panel and the
 * app's semantic tokens describe its own light/dark product surfaces, so there
 * is no token to name here.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black px-5 pb-[62px] pt-5 font-primary text-[#b5b5b5]"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-xs">UI magician Agent</span>
        <GearIcon className="h-4 w-[14px]" />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <ChevronUpIcon className="h-[5px] w-2 shrink-0" />
        <span className="truncate text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center gap-[9px]">
        <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
        <span className="font-primary-bold text-xs text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-1.5">
        <label htmlFor="testElem-token" className="text-2xs text-[#a4a4a3]">
          Personal Access Token
        </label>
        <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]" />
      </div>
      <input
        id="testElem-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-2xs text-[#737470] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-1.5">
        <label htmlFor="testElem-url" className="text-2xs text-[#a3a3a2]">
          Design URL
        </label>
        <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]" />
      </div>
      <input
        id="testElem-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-2xs text-[#71726e] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="mt-[22px] flex items-center justify-end gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Footer heading */}
      <h2 className="mt-[47px] font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

/** Settings gear shown at the top right of the panel. */
const GearIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

/** Upward chevron used by the two collapsible rows. */
const ChevronUpIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 8 5" fill="none" aria-hidden="true" {...props}>
    <path
      d="M1 4L4 1L7 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Circled "i" hint marker that follows a field label. */
const InfoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1" />
    <path
      d="M8 7.2V11.4"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.8" r="0.75" fill="currentColor" />
  </svg>
);
