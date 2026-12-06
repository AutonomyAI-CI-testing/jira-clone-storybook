import {
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * Self-contained recreation of the "UI magician Agent" panel from the attached
 * Figma frame (254x508). Static markup only: no props, no state, no data.
 *
 * The colours are literal values read from the frame's style guide rather than
 * this repo's semantic tokens, because the token layer is theme-scoped
 * (light/dark/lava/lime/barbie) and cannot express the frame's fixed dark skin.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#000000] px-5 py-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <h1 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <HiOutlineCog aria-hidden className="h-4 w-4 shrink-0 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <HiOutlineChevronDown
        aria-hidden
        className="h-2.5 w-2.5 shrink-0 text-[#8b9291]"
      />
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[75px] flex items-center gap-2">
      <HiOutlineChevronUp aria-hidden className="h-3 w-3 shrink-0 text-[#b2b2b1]" />
      <h2 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </h2>
    </div>

    <div className="mt-[28px]">
      <div className="flex items-center gap-2.5">
        <label
          htmlFor="testElem-token"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <HiOutlineInformationCircle
          aria-hidden
          className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="testElem-token"
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-2 font-primary-bold text-[11.5px] text-[#b5b5b5] placeholder:text-[#737470] focus:outline-none"
      />
    </div>

    <div className="mt-3">
      <div className="flex items-center gap-2.5">
        <label
          htmlFor="testElem-design-url"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <HiOutlineInformationCircle
          aria-hidden
          className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="testElem-design-url"
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-9 w-full border-2 border-[#929291] bg-[#272822] px-2 font-primary-bold text-[10.5px] text-[#b5b5b5] placeholder:text-[#71726e] focus:outline-none"
      />
    </div>

    <div className="mt-[22px] flex justify-end gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
