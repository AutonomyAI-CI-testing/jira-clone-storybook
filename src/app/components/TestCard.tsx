import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const ACTION_LABELS = ["Awesome", "Prepare"] as const;

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black px-5 pb-[62px] pt-5 text-left"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FiSettings size={15} aria-hidden="true" className="text-[#b5b5b5]" />
      </div>

      {/* Collapsed description */}
      <div className="ml-[3px] mt-[18px] flex items-center gap-[9px]">
        <FiChevronUp size={14} aria-hidden="true" className="text-[#8b9291]" />
        <span className="font-primary text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="ml-[6px] mt-[75px] flex items-center gap-[5px]">
        <FiChevronUp size={18} aria-hidden="true" className="text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <label
        htmlFor="testElem-personal-access-token"
        className="mt-[28px] flex items-center gap-5"
      >
        <span className="font-primary text-[11.5px] leading-[14px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FiInfo size={15} aria-hidden="true" className="text-[#a4a4a3]" />
      </label>
      <input
        id="testElem-personal-access-token"
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-[19px] font-primary text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <label
        htmlFor="testElem-design-url"
        className="mt-[11px] flex items-center gap-5"
      >
        <span className="font-primary text-[11.5px] leading-[14px] text-[#a3a3a2]">
          Design URL
        </span>
        <FiInfo size={15} aria-hidden="true" className="text-[#a3a3a2]" />
      </label>
      <input
        id="testElem-design-url"
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/"
        className="mt-[9px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[20px] font-primary text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="ml-6 mt-[22px] flex gap-[17px]">
        {ACTION_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded-[4px] bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Footer heading */}
      <span className="mt-[47px] font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
