import { HiChevronUp, HiInformationCircle } from "react-icons/hi";
import { IoSettingsOutline } from "react-icons/io5";

const ACTION_LABELS = ["Awesome", "Prepare"] as const;

/**
 * Static render of the "UI magician Agent" Figma frame. Self-contained smoke
 * test: no props, no data, and nothing in the app references it.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1e1e1e] px-5 pb-[62px] pt-5 font-primary-bold text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Settings"
        className="cursor-pointer text-[#b5b5b5]"
      >
        <IoSettingsOutline size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[14px] text-[#8b9291]">
      <HiChevronUp size={10} aria-hidden="true" />
      <span>From entire frame to a singl...</span>
    </div>

    <h3 className="mt-[77px] flex items-center gap-[5px] text-[13.5px] leading-[16px] text-[#b2b2b1]">
      <HiChevronUp size={12} aria-hidden="true" />
      <span>Add New Design</span>
    </h3>

    <div className="mt-[28px]">
      <div className="flex items-center gap-[20px] text-[11.5px] leading-[14px] text-[#a4a4a3]">
        <span>Personal Access Token</span>
        <HiInformationCircle size={15} aria-hidden="true" />
      </div>
      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <div className="flex items-center gap-[20px] text-[11.5px] leading-[14px] text-[#a3a3a2]">
        <span>Design URL</span>
        <HiInformationCircle size={15} aria-hidden="true" />
      </div>
      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[22px] flex justify-center gap-[17px]">
      {ACTION_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <h3 className="mt-[47px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);
