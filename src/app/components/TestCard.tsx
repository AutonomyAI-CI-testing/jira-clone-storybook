import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings4Line,
} from "react-icons/ri";

/**
 * Static reproduction of the "UI magician Agent" panel from the referenced
 * Figma frame. Smoke test only: self-contained, no props, no state, no
 * behaviour behind the fields or the buttons.
 *
 * Values (positions, sizes, colours, type) are taken from the frame's
 * extracted style guide rather than estimated from the image.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5"
  >
    {/* Title row */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <RiSettings4Line
        aria-hidden="true"
        size={16}
        className="shrink-0 text-[#B5B5B5]"
      />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[21px] flex items-center gap-2 pl-[3px]">
      <RiArrowUpSLine
        aria-hidden="true"
        size={12}
        className="shrink-0 text-[#8B9291]"
      />
      <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[74px] flex items-center gap-[5px] pl-[6px]">
      <RiArrowUpSLine
        aria-hidden="true"
        size={16}
        className="shrink-0 text-[#B2B2B1]"
      />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <label className="mt-[28px] flex flex-col">
      <span className="flex items-center gap-[10px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
        Personal Access Token
        <RiInformationLine
          aria-hidden="true"
          size={15}
          className="shrink-0"
        />
      </span>
      <input
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-5 font-primary text-[11.5px] leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]"
      />
    </label>

    {/* Design URL */}
    <label className="mt-[11px] flex flex-col">
      <span className="flex items-center gap-[10px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#A3A3A2]">
        Design URL
        <RiInformationLine
          aria-hidden="true"
          size={15}
          className="shrink-0"
        />
      </span>
      <input
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 font-primary text-[10.5px] leading-[12.71px] text-[#71726E] outline-none placeholder:text-[#71726E]"
      />
    </label>

    {/* Actions */}
    <div className="mt-[22px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <span className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);
