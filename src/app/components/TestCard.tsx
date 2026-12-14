import { useId } from "react";
import { HiOutlineCog, HiOutlineInformationCircle } from "react-icons/hi";
import { RiArrowDropUpLine } from "react-icons/ri";

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma frame.
 * Self-contained on purpose: no props, no state, no data. It is not wired into
 * any route — it exists to be rendered on its own.
 *
 * Its dark palette is deliberately literal rather than drawn from the theme
 * tokens, because the panel belongs to none of the app's five themes and no
 * declared token matches these values.
 */
export const TestCard = (): JSX.Element => {
  const tokenInputId = useId();
  const designUrlInputId = useId();

  return (
    <div id="testElem" className="w-[254px] bg-[#1c1d17] p-5 font-primary">
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <HiOutlineCog aria-hidden className="h-4 w-4 text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <RiArrowDropUpLine aria-hidden className="h-4 w-4 text-[#8b9291]" />
        <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px]">
        <RiArrowDropUpLine aria-hidden className="h-4 w-4 text-[#b2b2b1]" />
        <span className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center justify-between">
        <label
          htmlFor={tokenInputId}
          className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <HiOutlineInformationCircle
          aria-hidden
          className="h-4 w-4 text-[#a4a4a3]"
        />
      </div>

      <input
        id={tokenInputId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#b5b5b5] outline-none placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-[5px]">
        <label
          htmlFor={designUrlInputId}
          className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <HiOutlineInformationCircle
          aria-hidden
          className="h-4 w-4 text-[#a3a3a2]"
        />
      </div>

      <input
        id={designUrlInputId}
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] text-[#b5b5b5] outline-none placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex items-center justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <p className="mt-[47px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};
