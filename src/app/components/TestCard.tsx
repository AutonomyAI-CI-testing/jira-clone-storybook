import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsSharp,
} from "react-icons/io5";

/**
 * Standalone reproduction of the "UI magician Agent" Figma frame.
 *
 * A smoke test: self-contained, takes no props, renders no data and wires no
 * handlers. The palette is the frame's own, so it does not follow the app's
 * theme classes.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1c1d17] px-[20px] py-[20px] font-primary-bold text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16px]">UI magician Agent</span>
      <IoSettingsSharp
        aria-hidden="true"
        className="h-[16px] w-[14px] shrink-0 text-[#b5b5b5]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <IoChevronUp
        aria-hidden="true"
        className="h-[5px] w-[8px] shrink-0 text-[#8b9291]"
      />
      <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <IoChevronUp
        aria-hidden="true"
        className="h-[8px] w-[12px] shrink-0 text-[#b2b2b1]"
      />
      <span className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center justify-between">
      <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
      />
    </div>
    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-full rounded-none border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[10px]">
      <span className="text-[11.5px] leading-[14px] text-[#a3a3a2]">
        Design URL
      </span>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
      />
    </div>
    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-[24px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[47px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);
