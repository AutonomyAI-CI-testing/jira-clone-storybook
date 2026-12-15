import { FaChevronUp, FaCog } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";

const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078] transition-colors duration-200 ease-in-out hover:bg-[#9a4520]";

/**
 * Smoke-test component built from the attached Figma frame.
 * Self-contained on purpose: no props, no state, no data, no routing.
 * The frame is a dark panel from a different product, so its colours are the
 * frame's own literal values rather than this repo's semantic tokens.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] overflow-hidden bg-[#1C1D17] font-primary"
  >
    {/* Hairline strip across the top of the frame */}
    <div aria-hidden="true" className="h-[9px] w-full bg-black" />

    <div className="px-5 pb-[62px] pt-[11px]">
      {/* Header */}
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Open settings"
          className="-mt-px rounded p-0 text-[#b5b5b5] transition-colors duration-200 ease-in-out hover:text-white"
        >
          <FaCog size={16} />
        </button>
      </div>

      {/* Collapsed source row */}
      <button
        type="button"
        aria-label="Expand source selection"
        className="mt-[18px] flex w-full items-center gap-[9px] pl-[3px] text-left text-[11.5px] leading-[13.92px] font-primary-bold text-[#8b9291] transition-colors duration-200 ease-in-out hover:text-[#b5b5b5]"
      >
        <FaChevronUp size={10} className="shrink-0" />
        <span className="truncate">
          From entire frame to a single component
        </span>
      </button>

      {/* Section */}
      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <FaChevronUp size={12} className="shrink-0 text-[#b2b2b1]" />
        <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-3">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <IoInformationCircleOutline
          size={15}
          aria-hidden="true"
          className="shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border-2 border-[#a5adad] bg-[#272822] px-[18px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-3">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <IoInformationCircleOutline
          size={15}
          aria-hidden="true"
          className="shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] font-primary-bold text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="mt-5 flex justify-end gap-[17px]">
        <button type="button" className={actionButtonClass}>
          Awesome
        </button>
        <button type="button" className={actionButtonClass}>
          Prepare
        </button>
      </div>

      {/* Footer section */}
      <h3 className="mt-[49px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  </div>
);

export default TestCard;
