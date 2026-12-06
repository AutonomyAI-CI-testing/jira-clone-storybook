import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * TestCard reproduces the Figma frame "UI magician Agent / Add New Design"
 * (node 2-2, a 254x508 frame).
 *
 * The frame's palette — a warm near-black panel, rust buttons and a set of
 * muted greys — has no equivalent in the app's semantic token vocabulary, so
 * those values are kept here as literals in one place instead of being spread
 * through the markup. Layout, sizes and spacing follow the frame's measured
 * geometry.
 */
const PANEL_CLASS = "bg-[#1c1c1a]";
const FIELD_CLASS = "bg-[#272822]";
const BUTTON_CLASS = "bg-[#843a17]";
const ICON_CLASS = "shrink-0 text-[#d0d0d0]";

const labelRowClass = "flex items-center gap-5";
const labelClass = "text-[11.5px] leading-[13.92px]";
const fieldBaseClass = `mt-3 w-full ${FIELD_CLASS} px-5`;

export const TestCard = () => (
  <div
    id="testElem"
    className={`min-h-[508px] w-[254px] ${PANEL_CLASS} px-5 py-5 font-primary-bold`}
  >
    {/* Title row */}
    <div className="flex items-start justify-between gap-4">
      <h2 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <IoSettingsOutline aria-hidden className={ICON_CLASS} size={16} />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-4 flex items-center gap-2">
      <IoChevronUp aria-hidden className={ICON_CLASS} size={12} />
      <span className="min-w-0 truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Section heading */}
    <div className="mt-[77px] flex items-center gap-2">
      <IoChevronUp aria-hidden className={ICON_CLASS} size={14} />
      <h3 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    {/* Personal Access Token */}
    <div className={`mt-7 ${labelRowClass}`}>
      <span className={`${labelClass} text-[#a4a4a3]`}>
        Personal Access Token
      </span>
      <IoInformationCircleOutline aria-hidden className={ICON_CLASS} size={15} />
    </div>
    <input
      readOnly
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
      className={`${fieldBaseClass} h-9 border border-[#a5adad] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]`}
    />

    {/* Design URL */}
    <div className={`mt-3 ${labelRowClass}`}>
      <span className={`${labelClass} text-[#a3a3a2]`}>Design URL</span>
      <IoInformationCircleOutline aria-hidden className={ICON_CLASS} size={15} />
    </div>
    <input
      readOnly
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/"
      className={`${fieldBaseClass} h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]`}
    />

    {/* Actions */}
    <div className="mt-[22px] flex items-center gap-[17px] pl-6">
      <button
        type="button"
        className={`h-[37px] w-[85px] cursor-pointer rounded ${BUTTON_CLASS} text-[11.5px] leading-[13.92px] text-[#8c8078]`}
      >
        Awesome
      </button>
      <button
        type="button"
        className={`h-[37px] w-[85px] cursor-pointer rounded ${BUTTON_CLASS} text-[11.5px] leading-[13.92px] text-[#8c8078]`}
      >
        Prepare
      </button>
    </div>

    {/* Recent list heading */}
    <h3 className="mt-12 text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);
