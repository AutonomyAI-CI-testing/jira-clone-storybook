import {
  IoSettingsOutline,
  IoChevronUpOutline,
  IoInformationCircleOutline,
} from "react-icons/io5";

export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-[#1C1D17] px-5 py-5 font-primary">
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <IoSettingsOutline size={16} className="text-[#B5B5B5]" aria-hidden />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <IoChevronUpOutline size={14} className="text-[#8B9291]" aria-hidden />
      <span className="truncate text-[11.5px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[86px] flex items-center gap-2">
      <IoChevronUpOutline size={16} className="text-[#B2B2B1]" aria-hidden />
      <span className="font-primary-bold text-[13.5px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-3">
      <label
        htmlFor="test-card-token"
        className="text-[11.5px] text-[#A4A4A3]"
      >
        Personal Access Token
      </label>
      <IoInformationCircleOutline
        size={15}
        className="text-[#A4A4A3]"
        aria-hidden
      />
    </div>
    <input
      id="test-card-token"
      name="test-card-token"
      type="text"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-3 text-[11.5px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-3 flex items-center gap-3">
      <label htmlFor="test-card-url" className="text-[11.5px] text-[#A3A3A2]">
        Design URL
      </label>
      <IoInformationCircleOutline
        size={15}
        className="text-[#A3A3A2]"
        aria-hidden
      />
    </div>
    <input
      id="test-card-url"
      name="test-card-url"
      type="text"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-3 text-[11.5px] text-[#71726E] placeholder:text-[#71726E]"
    />

    <div className="mt-6 flex gap-4 pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px] font-primary-bold text-[13.5px] text-[#B0B0B0]">
      Recent Breakdowns
    </div>
  </div>
);
