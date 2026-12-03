import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] bg-black px-5 pt-5 pb-6 font-primary"
  >
    <div className="flex items-center justify-between">
      <h1 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <FiSettings aria-hidden="true" size={16} className="text-[#b5b5b5]" />
    </div>

    <p className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <FiChevronUp aria-hidden="true" size={12} />
      From entire frame to a singl...
    </p>

    <h2 className="mt-[77px] flex items-center gap-2 text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <FiChevronUp aria-hidden="true" size={14} />
      Add New Design
    </h2>

    <div className="mt-[28px] flex items-center gap-[19px]">
      <label
        htmlFor="test-card-token"
        className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <FiInfo aria-hidden="true" size={15} className="text-[#a4a4a3]" />
    </div>
    <input
      id="test-card-token"
      type="text"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-full rounded-none border border-[#a5adad] bg-[#272822] px-[18px] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[19px]">
      <label
        htmlFor="test-card-url"
        className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <FiInfo aria-hidden="true" size={15} className="text-[#a3a3a2]" />
    </div>
    <input
      id="test-card-url"
      type="text"
      readOnly
      placeholder="https://www.figma.com/file/"
      className="mt-[11px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[21px] flex gap-[15px] pl-[23px]">
      <button
        type="button"
        className="h-[40px] w-[87px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078] transition-colors duration-200 hover:bg-[#6f3113] active:bg-[#5c290f]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[40px] w-[87px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078] transition-colors duration-200 hover:bg-[#6f3113] active:bg-[#5c290f]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-[45px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
