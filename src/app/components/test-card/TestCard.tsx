import type { ReactElement } from "react";

const ICONS = {
  settings: "/images/test-card/settings.png",
  chevronCollapse: "/images/test-card/chevron-collapse.png",
  chevronSection: "/images/test-card/chevron-section.png",
  info: "/images/test-card/info.png",
} as const;

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma frame
 * (254 x 508). Self-contained: no props, no state and no data — the fields and
 * buttons are presentational placeholders, not working controls.
 *
 * Colours and type sizes are the frame's own values rather than the repo's
 * semantic tokens, because the design's warm charcoal-and-rust palette has no
 * equivalent in the app's theme. Type is set in the repo's CircularStd family
 * (the design uses Inter, which the app does not load).
 */
export const TestCard = (): ReactElement => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pb-5 pt-5 font-primary-bold text-[11.5px] leading-[13.92px]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Open settings"
        className="flex h-4 w-3.5 cursor-pointer items-center justify-center"
      >
        <img src={ICONS.settings} alt="" className="h-4 w-3.5" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <img
        src={ICONS.chevronCollapse}
        alt=""
        className="h-[5px] w-2 shrink-0"
      />
      <span className="truncate text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <img src={ICONS.chevronSection} alt="" className="h-2 w-3 shrink-0" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <label className="mt-[28px] flex flex-col">
      <span className="flex items-center gap-[20px] text-[#a4a4a3]">
        Personal Access Token
        <img src={ICONS.info} alt="" className="h-[15px] w-[15px] shrink-0" />
      </span>
      <input
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] pl-[19px] font-primary-bold text-[11.5px] text-[#b5b5b5] placeholder:text-[#737470]"
      />
    </label>

    <label className="mt-[11px] flex flex-col">
      <span className="flex items-center gap-[18px] text-[#a3a3a2]">
        Design URL
        <img src={ICONS.info} alt="" className="h-[15px] w-[15px] shrink-0" />
      </span>
      <input
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] pl-5 font-primary-bold text-[10.5px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />
    </label>

    <div className="mt-[23px] flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <p className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);
