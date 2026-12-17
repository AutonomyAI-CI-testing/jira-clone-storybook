import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Self-contained smoke-test component: no props, no state, nothing wired up.
 * Sizes, colours and offsets are taken from the frame's style guide and are
 * approximate on purpose.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black px-5 pb-10 pt-5"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <FiSettings aria-hidden="true" className="h-4 w-4 text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp
          aria-hidden="true"
          className="h-2.5 w-2.5 text-[#8b9291]"
        />
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl…
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FiChevronUp aria-hidden="true" className="h-3 w-3 text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center justify-between">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden="true" className="h-[15px] w-[15px] text-[#a4a4a3]" />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-3 font-primary-bold text-[11.5px] leading-[14px] text-[#b0b0b0] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center justify-between">
        <label
          htmlFor="test-card-design-url"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden="true" className="h-[15px] w-[15px] text-[#a3a3a2]" />
      </div>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 font-primary-bold text-[10.5px] leading-[13px] text-[#b0b0b0] placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px] pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
