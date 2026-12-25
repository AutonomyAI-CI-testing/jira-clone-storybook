import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Placeholder values shown in the card's two fields. They mirror the attached
 * Figma frame, which displays the two formats as static examples.
 */
const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const URL_PLACEHOLDER = "https://www.figma.com/file/:";

/**
 * TestCard — a self-contained reproduction of the "UI magician Agent" panel
 * from the attached Figma frame (see the task's Design References).
 *
 * Presentational only: it takes no props, holds no state and wires up no
 * behaviour, so it renders the same panel wherever it is dropped. The icons are
 * decorative glyphs (`aria-hidden`) because nothing in the card is interactive;
 * the two fields keep their visible labels wired to them with `htmlFor`/`id`.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary"
  >
    <div className="h-[9px] w-full bg-[#2A2B24]" aria-hidden="true" />

    <div className="flex flex-col px-5 pb-[62px] pt-[11px]">
      {/* Title */}
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <FaCog aria-hidden="true" className="h-4 w-4 text-[#b5b5b5]" />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-2">
        <FaChevronUp
          aria-hidden="true"
          className="h-[5px] w-[8px] shrink-0 text-[#8b9291]"
        />
        <span className="truncate text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a single design
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[77px] flex items-center gap-2">
        <FaChevronUp
          aria-hidden="true"
          className="h-2 w-3 shrink-0 text-[#b2b2b1]"
        />
        <h3 className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FaInfoCircle
          aria-hidden="true"
          className="h-[15px] w-[15px] text-[#a4a4a3]"
        />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder={TOKEN_PLACEHOLDER}
        className="mt-3 h-[36px] w-[211px] border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470] focus-visible:outline focus-visible:outline-2 focus-visible:outline-border-brand"
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FaInfoCircle
          aria-hidden="true"
          className="h-[15px] w-[15px] text-[#a3a3a2]"
        />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder={URL_PLACEHOLDER}
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-border-brand"
      />

      {/* Actions */}
      <div className="ml-6 mt-[23px] flex items-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078] hover:bg-[#9A4520] active:bg-[#6F3013] focus-visible:outline focus-visible:outline-2 focus-visible:outline-border-brand"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078] hover:bg-[#9A4520] active:bg-[#6F3013] focus-visible:outline focus-visible:outline-2 focus-visible:outline-border-brand"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  </div>
);
