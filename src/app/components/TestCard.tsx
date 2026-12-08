import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-5 py-5 font-primary text-xs text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span>UI magician Agent</span>
        <IoSettingsOutline aria-hidden size={16} className="shrink-0" />
      </div>

      <div className="mt-4 flex items-center gap-2 text-2xs text-[#8b9291]">
        <IoChevronUpOutline aria-hidden size={10} className="shrink-0" />
        <span className="truncate">From entire frame to a singl...</span>
      </div>

      <div className="mt-20 flex items-center gap-2 text-xs text-[#b2b2b1]">
        <IoChevronUpOutline aria-hidden size={13} className="shrink-0" />
        <span>Add New Design</span>
      </div>

      <div className="mt-7 flex items-center gap-2 text-2xs text-[#a4a4a3]">
        <span>Personal Access Token</span>
        <IoInformationCircleOutline aria-hidden size={15} className="shrink-0" />
      </div>

      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2.5 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-3 text-2xs text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-3 flex items-center gap-2 text-2xs text-[#a3a3a2]">
        <span>Design URL</span>
        <IoInformationCircleOutline aria-hidden size={15} className="shrink-0" />
      </div>

      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-2.5 h-9 w-full border-2 border-[#929291] bg-[#272822] px-3 text-2xs text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-6 flex gap-4 pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <p className="mt-12 text-xs text-[#b0b0b0]">Recent Breakdowns</p>
    </div>
  );
};
