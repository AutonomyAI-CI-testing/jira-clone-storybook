import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-black px-5 py-5 font-primary">
    {/* Header */}
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings
        role="img"
        aria-label="Settings"
        className="h-4 w-[14px] shrink-0 text-[#b5b5b5]"
      />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden
        className="h-[5px] w-2 shrink-0 text-[#8b9291]"
      />
      <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Section heading */}
    <div className="mt-16 flex items-center gap-2">
      <FiChevronUp aria-hidden className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="testElem-personal-access-token"
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo
          role="img"
          aria-label="About the personal access token"
          className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="testElem-personal-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="h-9 w-full border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    {/* Design URL */}
    <div className="mt-3 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="testElem-design-url"
          className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo
          role="img"
          aria-label="About the design URL"
          className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="testElem-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="h-9 w-full border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-[22px] flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Footer heading */}
    <span className="mt-[47px] block text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
