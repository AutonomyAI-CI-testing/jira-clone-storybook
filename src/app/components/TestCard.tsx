import { MdInfoOutline, MdKeyboardArrowUp, MdSettings } from "react-icons/md";

/**
 * Static reproduction of the "UI magician Agent / Add New Design" Figma frame.
 *
 * Smoke test: self-contained, no props, no state and no handlers. The frame's
 * colours are literal values here on purpose — it sits outside the product's
 * semantic token set and is not wired into any screen.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] overflow-auto bg-[#1c1d17] p-5"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <MdSettings
        size={16}
        aria-hidden
        className="shrink-0 text-[#b5b5b5]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <MdKeyboardArrowUp
        size={16}
        aria-hidden
        className="shrink-0 text-[#8b9291]"
      />
      <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <MdKeyboardArrowUp
        size={16}
        aria-hidden
        className="shrink-0 text-[#b2b2b1]"
      />
      <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[28px]">
      <div className="flex items-center gap-1.5">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <MdInfoOutline
          size={15}
          aria-hidden
          className="shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[12px]">
      <div className="flex items-center gap-1.5">
        <label
          htmlFor="test-card-design-url"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <MdInfoOutline
          size={15}
          aria-hidden
          className="shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[10px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[20px] font-primary-bold text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);
