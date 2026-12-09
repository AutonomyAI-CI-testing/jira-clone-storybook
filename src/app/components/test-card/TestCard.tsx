import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test component: a static reproduction of the "UI magician Agent" panel
 * from the attached Figma frame. Self-contained, no props, not wired into the
 * app. Values are approximations taken from the frame's style guide.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 pt-5 [font-family:Inter,ui-sans-serif,system-ui,sans-serif] antialiased"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16px] font-semibold text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FiSettings size={15} className="mr-[4px] text-[#b5b5b5]" />
      </div>

      {/* Collapsed summary */}
      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp size={12} className="shrink-0 text-[#8b9291]" />
        <span className="truncate text-[11.5px] leading-[14px] font-semibold text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[77px] flex items-center gap-2">
        <FiChevronUp
          size={16}
          strokeWidth={3}
          className="shrink-0 text-[#b2b2b1]"
        />
        <span className="text-[13.5px] leading-[16px] font-semibold text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-5">
        <span className="text-[11.5px] leading-[14px] font-semibold text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FiInfo size={15} className="shrink-0 text-[#a4a4a3]" />
      </div>
      <div className="mt-[12px] flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] px-[19px]">
        <span className="text-[11.5px] leading-[14px] font-semibold text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-5">
        <span className="text-[11.5px] leading-[14px] font-semibold text-[#a3a3a2]">
          Design URL
        </span>
        <FiInfo size={15} className="shrink-0 text-[#a3a3a2]" />
      </div>
      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[20px]">
        <span className="text-[10.5px] leading-[13px] font-semibold text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex gap-[17px] pl-6">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[14px] font-semibold text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[14px] font-semibold text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <span className="mt-[47px] text-[13.5px] leading-[16px] font-semibold text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
