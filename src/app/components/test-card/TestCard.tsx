import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#2b2b2b] px-5 pb-[62px] pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <IoSettingsOutline
        aria-hidden="true"
        className="h-4 w-4 text-[#c5c5c5]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-1">
      <IoChevronUpOutline
        aria-hidden="true"
        className="h-[5px] w-2 shrink-0 text-[#8b9291]"
      />
      <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-1.5">
      <IoChevronUpOutline
        aria-hidden="true"
        className="h-2 w-3 shrink-0 text-[#b2b2b1]"
      />
      <span className="text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center justify-between">
      <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
      />
    </div>

    <div className="mt-3 flex h-9 w-full items-center border border-[#a5adad] bg-[#272822] px-4">
      <span className="text-[11.5px] leading-[14px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[14px] text-[#a3a3a2]">
        Design URL
      </span>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
      />
    </div>

    <div className="mt-[11px] flex h-[37px] w-full items-center border-2 border-[#929291] bg-[#272822] px-4">
      <span className="text-[10.5px] leading-[13px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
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

    <div className="mt-[46px]">
      <span className="text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);
