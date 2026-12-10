import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. Self-contained on purpose: no props, no state, no data.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-[13.5px] leading-[16.34px]">UI magician Agent</h2>
      <FiSettings
        role="img"
        aria-label="Agent settings"
        size={16}
        className="text-[#b5b5b5]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        size={12}
        className="shrink-0 text-[#8b9291]"
      />
      <p className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </p>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        size={14}
        className="shrink-0 text-[#b2b2b1]"
      />
      <h3 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[28px] flex items-center gap-[12px]">
      <label
        htmlFor="testElem-token"
        className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <FiInfo
        role="img"
        aria-label="About personal access tokens"
        size={15}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>

    <input
      id="testElem-token"
      name="testElem-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-3 text-[11.5px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[12px]">
      <label
        htmlFor="testElem-url"
        className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <FiInfo
        role="img"
        aria-label="About design URLs"
        size={15}
        className="shrink-0 text-[#a3a3a2]"
      />
    </div>

    <input
      id="testElem-url"
      name="testElem-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex justify-end gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);
