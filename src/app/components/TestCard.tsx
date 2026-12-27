import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Smoke-test component: it takes no props, holds no state and is not rendered by
 * any route. Values come from the frame's extracted style guide and are written as
 * arbitrary Tailwind utilities because the frame's palette (near-black panel,
 * `#272822` fields, `#843a17` buttons) has no counterpart in the app's semantic
 * tokens.
 */
const BUTTON_CLASS_NAME =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#0a0a0a] px-5 pb-8 pt-5 text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[13.5px] font-semibold leading-[16.34px]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Agent settings"
          className="rounded text-[#b5b5b5]"
        >
          <FaCog aria-hidden size={15} />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FaChevronUp aria-hidden size={8} className="shrink-0 text-[#8b9291]" />
        <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
          From entire frame to a single component
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FaChevronUp aria-hidden size={12} className="shrink-0 text-[#b2b2b1]" />
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center justify-between">
        <label
          htmlFor="test-card-access-token"
          className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FaInfoCircle aria-hidden size={15} className="text-[#a4a4a3]" />
      </div>
      <input
        id="test-card-access-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[11px] h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-2 text-[11.5px] font-semibold leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center justify-between">
        <label
          htmlFor="test-card-design-url"
          className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FaInfoCircle aria-hidden size={15} className="text-[#a3a3a2]" />
      </div>
      <input
        id="test-card-design-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-2 text-[10.5px] font-semibold leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-[21px] flex gap-[17px] pl-6">
        <button type="button" className={BUTTON_CLASS_NAME}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS_NAME}>
          Prepare
        </button>
      </div>

      <h3 className="mt-12 text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};
