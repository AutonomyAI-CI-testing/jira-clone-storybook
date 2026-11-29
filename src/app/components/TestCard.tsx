import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. Self-contained on purpose: no props, no state, nothing wired up — the
 * two fields show their placeholder text and the two buttons are inert.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-[20px] pb-[20px] pt-[20px] font-primary-bold"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FiSettings
          size={16}
          className="shrink-0 text-[#b5b5b5]"
          aria-hidden="true"
        />
      </div>

      {/* Collapsed breakdown row */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <FiChevronUp
          size={8}
          className="ml-[3px] shrink-0 text-[#8b9291]"
          aria-hidden="true"
        />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[24px] h-[1px] w-full bg-[#1f1f1f]" />

      {/* Section heading */}
      <div className="mt-[58px] flex items-center gap-[5px]">
        <FiChevronUp
          size={12}
          className="ml-[6px] shrink-0 text-[#b2b2b1]"
          aria-hidden="true"
        />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center">
        <span className="w-[153px] text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FiInfo
          size={15}
          className="shrink-0 text-[#a4a4a3]"
          aria-hidden="true"
        />
      </div>
      <div className="mt-[12px] flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
        <span className="text-[11.5px] leading-[13.92px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL */}
      <div className="mt-[11px] flex items-center">
        <span className="w-[80px] text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <FiInfo
          size={15}
          className="shrink-0 text-[#a3a3a2]"
          aria-hidden="true"
        />
      </div>
      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-[20px]">
        <span className="text-[10.5px] leading-[12.71px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex gap-[17px] pl-[24px]">
        <span className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]">
          Awesome
        </span>
        <span className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]">
          Prepare
        </span>
      </div>

      {/* Recent */}
      <p className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};
