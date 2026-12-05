import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="h-[508px] w-[254px] overflow-hidden rounded-lg bg-[#1c1d17] font-primary-bold text-[#b5b5b5]"
    >
      <div className="h-[9px] w-full bg-[#2b2c24]" />

      <div className="px-5 pt-5">
        <div className="flex items-start justify-between">
          <span className="text-[13.5px] leading-4">UI magician Agent</span>
          <FiSettings aria-hidden className="shrink-0" size={16} />
        </div>

        <div className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-4 text-[#8b9291]">
          <FiChevronUp aria-hidden className="shrink-0" size={10} />
          <span className="truncate">From entire frame to a singl...</span>
        </div>

        <div className="mt-[77px] flex items-center gap-2 text-[13.5px] leading-4 text-[#b2b2b1]">
          <FiChevronUp aria-hidden className="shrink-0" size={12} />
          <span>Add New Design</span>
        </div>

        <label
          htmlFor="test-card-access-token"
          className="mt-7 flex items-center gap-2 text-[11.5px] leading-4 text-[#a4a4a3]"
        >
          Personal Access Token
          <FiInfo aria-hidden className="shrink-0" size={15} />
        </label>
        <input
          id="test-card-access-token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full rounded-none border border-[#a5adad] bg-[#272822] px-4 text-[11.5px] leading-4 text-[#737470] placeholder:text-[#737470]"
        />

        <label
          htmlFor="test-card-design-url"
          className="mt-[11px] flex items-center gap-2 text-[11.5px] leading-4 text-[#a3a3a2]"
        >
          Design URL
          <FiInfo aria-hidden className="shrink-0" size={15} />
        </label>
        <input
          id="test-card-design-url"
          placeholder="https://www.figma.com/file/:"
          className="mt-[11px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-4 text-[10.5px] leading-4 text-[#71726e] placeholder:text-[#71726e]"
        />

        <div className="mt-[22px] flex justify-end gap-[17px]">
          <button
            type="button"
            className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-4 text-[#8c8078]"
          >
            Awesome
          </button>
          <button
            type="button"
            className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-4 text-[#8c8078]"
          >
            Prepare
          </button>
        </div>

        <div className="mt-[47px] text-[13.5px] leading-4 text-[#b0b0b0]">
          Recent Breakdowns
        </div>
      </div>
    </div>
  );
};
