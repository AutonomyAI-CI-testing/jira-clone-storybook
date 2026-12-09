import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

// Smoke-test component: reproduces the "UI magician Agent" Figma frame.
// Self-contained and inert on purpose — the colours and metrics are the frame's
// own values rather than this repo's semantic tokens.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-black p-5 font-primary-bold text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px]">UI magician Agent</span>
      <IoSettingsOutline aria-hidden="true" className="h-4 w-4 shrink-0" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
      <IoChevronUp aria-hidden="true" className="h-2 w-2 shrink-0" />
      <span className="truncate text-[11.5px] leading-[13.92px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] text-[#b2b2b1]">
      <IoChevronUp aria-hidden="true" className="h-3 w-3 shrink-0" />
      <span className="text-[13.5px] leading-[16.34px]">Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-[10px] text-[#a4a4a3]">
      <span className="text-[11.5px] leading-[13.92px]">
        Personal Access Token
      </span>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="h-[15px] w-[15px] shrink-0"
      />
    </div>

    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[10px] text-[#a3a3a2]">
      <span className="text-[11.5px] leading-[13.92px]">Design URL</span>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="h-[15px] w-[15px] shrink-0"
      />
    </div>

    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] text-[#71726e] outline-none placeholder:text-[#71726e]"
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
