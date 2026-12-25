import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// Static reproduction of an external Figma frame, used as a smoke test of the
// design-to-component path. It takes no props and has no behaviour: the inputs
// and buttons are presentational markup only.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5"
  >
    {/* Title */}
    <div className="flex h-4 items-center justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-4 text-[#B5B5B5]">
        UI magician Agent
      </h2>
      <FiSettings size={16} className="text-[#B5B5B5]" aria-hidden />
    </div>

    {/* Collapsed summary */}
    <div className="mt-[18px] flex h-[14px] items-center gap-2">
      <FiChevronUp size={8} className="shrink-0 text-[#8B9291]" aria-hidden />
      <span className="truncate font-primary-bold text-[11.5px] leading-[14px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Section header */}
    <div className="mt-[77px] flex h-4 items-center gap-2">
      <FiChevronUp size={12} className="shrink-0 text-[#B2B2B1]" aria-hidden />
      <span className="font-primary-bold text-[13.5px] leading-4 text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    {/* Token field */}
    <div className="mt-[28px] flex h-[14px] items-center gap-4">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#A4A4A3]">
        Personal Access Token
      </span>
      <FiInfo size={15} className="shrink-0 text-[#A4A4A3]" aria-hidden />
    </div>
    <div className="mt-[10px] flex h-[39px] items-center border border-[#A5ADAD] bg-[#272822] px-5">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    {/* URL field */}
    <div className="mt-[10px] flex h-[14px] items-center gap-4">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#A3A3A2]">
        Design URL
      </span>
      <FiInfo size={15} className="shrink-0 text-[#A3A3A2]" aria-hidden />
    </div>
    <div className="mt-[9px] flex h-[41px] items-center border-2 border-[#929291] bg-[#272822] px-5">
      <span className="font-primary-bold text-[10.5px] leading-[13px] text-[#71726E]">
        https://www.figma.com/file/:
      </span>
    </div>

    {/* Actions */}
    <div className="mt-[19px] flex h-[37px] items-center justify-center gap-[17px]">
      <button
        type="button"
        className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    {/* Footer */}
    <div className="mt-[48px] flex h-4 items-center">
      <span className="font-primary-bold text-[13.5px] leading-4 text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);
