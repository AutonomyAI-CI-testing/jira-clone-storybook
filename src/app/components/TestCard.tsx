import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// Static reproduction of the "UI magician Agent" Figma frame. It takes no props
// and holds no state on purpose: it is a smoke test of the build-and-preview
// path, so nothing on it is wired to the app.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="h-[508px] w-[254px] bg-[#1c1d17] pl-5 pr-6 pt-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FiSettings size={16} className="shrink-0 text-[#b5b5b5]" />
      </div>

      {/* Collapsed description */}
      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp size={10} className="shrink-0 text-[#8b9291]" />
        <span className="truncate font-primary-light text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[77px] flex items-center gap-[5px]">
        <FiChevronUp size={13} className="shrink-0 text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-2">
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FiInfo size={15} className="shrink-0 text-[#a4a4a3]" />
      </div>
      <div className="mt-3 flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
        <span className="font-primary-light text-[11.5px] leading-[14px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-2">
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]">
          Design URL
        </span>
        <FiInfo size={15} className="shrink-0 text-[#a3a3a2]" />
      </div>
      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-5">
        <span className="font-primary-light text-[10.5px] leading-[13px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <div className="ml-6 mt-[22px] flex gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078] flex-center"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078] flex-center"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-[47px] font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};
