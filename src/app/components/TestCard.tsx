import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * Static recreation of the "UI magician Agent" panel from the Figma frame.
 * Smoke test only: no props, no state, nothing wired into the app. The frame's
 * Inter type and its colours are one-off values, so they are written as
 * arbitrary Tailwind values instead of design tokens.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="box-border min-h-[508px] w-[254px] bg-black px-5 py-5 font-primary text-[13.5px] text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold leading-[16.34px]">
          UI magician Agent
        </span>
        <HiOutlineCog aria-hidden className="shrink-0" size={16} />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <HiOutlineChevronUp aria-hidden className="shrink-0" size={10} />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <HiOutlineChevronUp aria-hidden className="shrink-0" size={14} />
        <span className="font-primary-bold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7 flex items-center gap-3">
        <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <HiOutlineInformationCircle
          aria-hidden
          className="shrink-0"
          size={15}
        />
      </div>

      <div className="mt-[10px] box-border flex h-[39px] w-full items-center border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </div>

      <div className="mt-[10px] flex items-center gap-3">
        <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <HiOutlineInformationCircle
          aria-hidden
          className="shrink-0"
          size={15}
        />
      </div>

      <div className="mt-[9px] box-border flex h-[41px] w-full items-center border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </div>

      <div className="mt-[18px] flex gap-[17px] pl-6">
        <span className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078] flex-center">
          Awesome
        </span>
        <span className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078] flex-center">
          Prepare
        </span>
      </div>

      <div className="mt-[49px] font-primary-bold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};
