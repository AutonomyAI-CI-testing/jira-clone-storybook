import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

const ACCESS_TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const DESIGN_URL_PLACEHOLDER = "https://www.figma.com/file/:";

/**
 * Static reproduction of the "UI magician Agent" Figma frame, kept as a
 * self-contained smoke test: no props, no state, no data of its own.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#000000] px-5 py-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FaCog aria-hidden="true" className="shrink-0 text-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <FaChevronUp
        aria-hidden="true"
        className="shrink-0 text-[8px] text-[#8b9291]"
      />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl…
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FaChevronUp
        aria-hidden="true"
        className="shrink-0 text-[12px] text-[#b2b2b1]"
      />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FaInfoCircle
        aria-hidden="true"
        className="shrink-0 text-[15px] text-[#a4a4a3]"
      />
    </div>
    <input
      readOnly
      aria-label="Personal Access Token"
      value={ACCESS_TOKEN_PLACEHOLDER}
      className="mt-[12px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <FaInfoCircle
        aria-hidden="true"
        className="shrink-0 text-[15px] text-[#a3a3a2]"
      />
    </div>
    <input
      readOnly
      aria-label="Design URL"
      value={DESIGN_URL_PLACEHOLDER}
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] text-[#71726e]"
    />

    <div className="ml-[24px] mt-[21px] flex gap-[17px]">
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

    <h2 className="mt-[48px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
