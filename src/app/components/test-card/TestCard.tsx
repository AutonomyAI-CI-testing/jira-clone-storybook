import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * Static reproduction of the "UI magician Agent" frame. Self-contained and
 * non-interactive by design: it is a smoke test for the design-to-component
 * path, not product UI. Colours and metrics come from the frame's exported
 * style guide and SVGs, so they are literal rather than token-based.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="relative flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary text-[#B5B5B5]"
    >
      <div className="absolute left-0 top-0 h-[9px] w-full bg-white/5" />

      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16px]">
          UI magician Agent
        </span>
        <HiOutlineCog
          aria-hidden="true"
          size={16}
          className="mr-1 text-[#B5B5B5]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[14px] text-[#8B9291]">
        <HiChevronUp aria-hidden="true" size={10} />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-[9px] text-[13.5px] leading-[16px] text-[#B2B2B1]">
        <HiChevronUp aria-hidden="true" size={13} />
        <span className="font-primary-bold">Add New Design</span>
      </div>

      <div className="mt-[28px] flex items-center gap-[24px] text-[11.5px] leading-[14px] text-[#A4A4A3]">
        <span className="font-primary-bold">Personal Access Token</span>
        <HiOutlineInformationCircle aria-hidden="true" size={15} />
      </div>

      <div className="mt-[12px] flex h-[36px] w-[211px] items-center bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] outline outline-1 outline-[#A5ADAD]">
        figd_xxxxxxxxxxxxxxxxxx
      </div>

      <div className="mt-[11px] flex items-center gap-[24px] text-[11.5px] leading-[14px] text-[#A3A3A2]">
        <span className="font-primary-bold">Design URL</span>
        <HiOutlineInformationCircle aria-hidden="true" size={15} />
      </div>

      <div className="mt-[11px] flex h-[37px] w-[211px] items-center bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#71726E] outline outline-2 outline-[#929291]">
        https://www.figma.com/file/:
      </div>

      <div className="ml-[24px] mt-[23px] flex gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-[46px] text-[13.5px] leading-[16px] text-[#B0B0B0]">
        <span className="font-primary-bold">Recent Breakdowns</span>
      </div>
    </div>
  );
};
