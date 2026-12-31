import { useId } from "react";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * A static rendering of the "UI magician Agent" panel from the attached Figma
 * frame. It is a self-contained smoke-test component: no props, no state and no
 * interaction, and it is deliberately not wired to the app's design tokens.
 */
export const TestCard = (): JSX.Element => {
  const tokenId = useId();
  const urlId = useId();

  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 pt-5 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Settings"
          className="text-[#b5b5b5]"
        >
          <FiSettings size={16} aria-hidden />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-2 text-[11.5px] text-[#8b9291]">
        <FiChevronUp size={12} aria-hidden />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-2 font-primary-bold text-[13.5px] text-[#b2b2b1]">
        <FiChevronUp size={14} aria-hidden />
        <span>Add New Design</span>
      </div>

      <div className="mt-[28px] flex items-center gap-2 text-[11.5px] text-[#a4a4a3]">
        <label htmlFor={tokenId}>Personal Access Token</label>
        <FiInfo size={15} aria-hidden />
      </div>
      <input
        id={tokenId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#a4a4a3] placeholder:text-[#737470]"
      />

      <div className="mt-[10px] flex items-center gap-2 text-[11.5px] text-[#a3a3a2]">
        <label htmlFor={urlId}>Design URL</label>
        <FiInfo size={15} aria-hidden />
      </div>
      <input
        id={urlId}
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[9px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] text-[#a4a4a3] placeholder:text-[#71726e]"
      />

      <div className="mt-[20px] flex gap-[17px] pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <p className="mt-[47px] font-primary-bold text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};
