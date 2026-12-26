import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

const CHEVRON_SIZE = 12;
const INFO_ICON_SIZE = 15;
const SETTINGS_ICON_SIZE = 16;

/**
 * A self-contained, presentational card that reproduces the "UI magician Agent"
 * panel from the Figma smoke-test frame.
 *
 * It takes no props and holds no state — it exists to prove that a Figma frame
 * can be turned into a component and rendered in one pass. Colours, spacing and
 * typography are deliberately approximate, and the panel is dark by
 * construction rather than following the app's theme.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#000000] px-5 py-5"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <IoSettingsOutline
        aria-hidden
        size={SETTINGS_ICON_SIZE}
        className="shrink-0 text-[#b5b5b5]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <IoChevronUp
        aria-hidden
        size={CHEVRON_SIZE}
        className="shrink-0 text-[#8b9291]"
      />
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[9px]">
      <IoChevronUp
        aria-hidden
        size={CHEVRON_SIZE}
        className="shrink-0 text-[#b2b2b1]"
      />
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center justify-between">
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <IoInformationCircleOutline
        aria-hidden
        size={INFO_ICON_SIZE}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>

    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] font-semibold text-[#b5b5b5] placeholder:text-[#737470] focus:outline-none"
    />

    <div className="mt-[11px] flex items-center justify-between">
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <IoInformationCircleOutline
        aria-hidden
        size={INFO_ICON_SIZE}
        className="shrink-0 text-[#a3a3a2]"
      />
    </div>

    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-9 w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] font-semibold text-[#b5b5b5] placeholder:text-[#71726e] focus:outline-none"
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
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

    <span className="mt-[47px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
