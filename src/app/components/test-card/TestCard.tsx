import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. Self-contained by design: no props, no state and no handlers, so it
 * renders the same thing everywhere. The frame's own values (positions, sizes
 * and colours) are used as literals because no semantic token in this design
 * system is close to them.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black px-5 pb-[62px] pt-5 text-left font-primary-bold"
    >
      <div className="flex items-start justify-between">
        <h1 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <FaCog size={14} aria-hidden className="shrink-0 text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FaChevronUp size={8} aria-hidden className="shrink-0 text-[#8b9291]" />
        <p className="min-w-0 truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a single component
        </p>
      </div>

      <div className="mt-[77px] flex items-center gap-1.5">
        <FaChevronUp
          size={12}
          aria-hidden
          className="shrink-0 text-[#b2b2b1]"
        />
        <h2 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      <div className="mt-[28px] flex items-center gap-5">
        <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FaInfoCircle
          size={15}
          aria-hidden
          className="shrink-0 text-[#a4a4a3]"
        />
      </div>

      <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </div>

      <div className="mt-3 flex items-center gap-5">
        <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <FaInfoCircle
          size={15}
          aria-hidden
          className="shrink-0 text-[#a3a3a2]"
        />
      </div>

      <div className="mt-3 flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </div>

      <div className="mt-[22px] flex gap-[17px] pl-6">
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

      <h2 className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

export default TestCard;
