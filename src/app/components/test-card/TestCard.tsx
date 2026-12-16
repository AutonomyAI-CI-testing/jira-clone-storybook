import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from the design frame.
 *
 * Self-contained and prop-less: the fields and buttons are presentational, so
 * nothing here holds state or calls out to the Figma API.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden className="h-4 w-4 text-[#C7C7C7]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden className="h-2.5 w-2.5 text-[#B5B5B5]" />
      <span className="text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[62px] flex items-center gap-3">
      <FiChevronUp aria-hidden className="h-3 w-3 text-[#B2B2B1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[12px]">
      <div className="flex items-center gap-3">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] leading-[13.92px] text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden className="h-[15px] w-[15px] text-[#B5B5B5]" />
      </div>
      <input
        id="test-card-token"
        type="text"
        autoComplete="off"
        spellCheck={false}
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-9 w-full rounded-none border-2 border-[#A5ADAD] bg-[#272822] px-5 text-[11.5px] text-[#B5B5B5] placeholder:text-[11.5px] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[10px]">
      <div className="flex items-center gap-3">
        <label
          htmlFor="test-card-url"
          className="text-[11.5px] leading-[13.92px] text-[#A3A3A2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden className="h-[15px] w-[15px] text-[#B5B5B5]" />
      </div>
      <input
        id="test-card-url"
        type="text"
        autoComplete="off"
        spellCheck={false}
        placeholder="https://www.figma.com/file/"
        className="mt-[10px] h-9 w-full rounded-none border-2 border-[#929291] bg-[#272822] px-5 text-[11.5px] text-[#B5B5B5] placeholder:text-[10.5px] placeholder:text-[#71726E]"
      />
    </div>

    <div className="mt-[18px] flex justify-center gap-4">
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

    <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </h2>
  </div>
);
