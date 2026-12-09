import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

const BUTTON_LABELS = ["Awesome", "Prepare"];

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 * Self-contained smoke-test card: no props, no state, no behaviour.
 */
export const TestCard = (): JSX.Element => (
  <div id="testElem">
    <div className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary">
      {/* Panel title */}
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <FaCog aria-hidden size={14} className="shrink-0 text-[#B5B5B5]" />
      </div>

      {/* Collapsed row */}
      <div className="mt-[18px] flex items-center gap-2 text-[#8B9291]">
        <FaChevronUp aria-hidden size={8} className="shrink-0" />
        <span className="truncate text-[11.5px] leading-[13.92px]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section header */}
      <div className="mt-[77px] flex items-center gap-2 text-[#B2B2B1]">
        <FaChevronUp aria-hidden size={10} className="shrink-0" />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-7 flex items-center gap-3">
        <span className="text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
          Personal Access Token
        </span>
        <FaInfoCircle aria-hidden size={15} className="shrink-0 text-[#A4A4A3]" />
      </div>
      <div className="mt-3 flex h-9 items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL */}
      <div className="mt-3 flex items-center gap-3">
        <span className="text-[11.5px] leading-[13.92px] text-[#A3A3A2]">
          Design URL
        </span>
        <FaInfoCircle aria-hidden size={15} className="shrink-0 text-[#A3A3A2]" />
      </div>
      <div className="mt-3 flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-5">
        <span className="truncate text-[10.5px] leading-[12.71px] text-[#71726E]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <div className="mt-[22px] ml-6 flex gap-[17px]">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Footer heading */}
      <span className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);
