import { FaChevronUp, FaCog } from "react-icons/fa";
import { FiInfo } from "react-icons/fi";

const ACTIONS = ["Awesome", "Prepare"] as const;

/**
 * Static mock of the "UI magician Agent" Figma frame.
 *
 * Self-contained smoke test: no props, no state, and deliberately not wired
 * into any route or screen. Colours are arbitrary values because the frame's
 * palette is unrelated to this repo's semantic token themes.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FaCog aria-hidden className="h-4 w-4 text-[#b0b0b0]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FaChevronUp aria-hidden className="h-2 w-2 shrink-0 text-[#8b9291]" />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FaChevronUp aria-hidden className="h-3 w-3 shrink-0 text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-2">
        <label
          htmlFor="test-card-access-token"
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden className="h-[15px] w-[15px] text-[#a4a4a3]" />
      </div>
      <input
        id="test-card-access-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-[36px] w-[211px] border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-2">
        <label
          htmlFor="test-card-design-url"
          className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden className="h-[15px] w-[15px] text-[#a3a3a2]" />
      </div>
      <input
        id="test-card-design-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-5 flex justify-end gap-[17px]">
        {ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            {action}
          </button>
        ))}
      </div>

      <span className="mt-auto font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
