import { MdInfoOutline, MdKeyboardArrowUp, MdSettings } from "react-icons/md";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#191919] px-5 pb-16 pt-5 font-primary text-[#b5b5b5]"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px]">
        UI magician Agent
      </span>
      <MdSettings
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-[#9a9a9a]"
      />
    </div>

    {/* Collapsed summary */}
    <div className="mt-[18px] flex items-center gap-1.5">
      <MdKeyboardArrowUp
        aria-hidden="true"
        className="h-[9px] w-[12px] shrink-0 text-[#8b9291]"
      />
      <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[75px] flex items-center gap-1.5">
      <MdKeyboardArrowUp
        aria-hidden="true"
        className="h-[11px] w-[14px] shrink-0 text-[#b2b2b1]"
      />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7">
      <div className="flex items-center gap-4">
        <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <MdInfoOutline
          aria-hidden="true"
          className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2.5 h-[39px] w-full border border-[#a5adad] bg-[#272822] px-2 text-[11.5px] leading-[14px] text-[#b5b5b5] placeholder:text-[#737470]"
      />
    </div>

    {/* Design URL */}
    <div className="mt-2.5">
      <div className="flex items-center gap-4">
        <span className="text-[11.5px] leading-[14px] text-[#a3a3a2]">
          Design URL
        </span>
        <MdInfoOutline
          aria-hidden="true"
          className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-2 h-[41px] w-full border-2 border-[#929291] bg-[#272822] px-2 text-[10.5px] leading-[13px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-5 flex items-center gap-4 px-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
