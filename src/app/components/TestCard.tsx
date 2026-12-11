import { useId } from "react";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Self-contained smoke test: no props, no state, no data. The palette and type
 * sizes come straight from the frame rather than the app's semantic tokens,
 * because this component is deliberately outside the theme system.
 */
export const TestCard = (): JSX.Element => {
  const tokenInputId = useId();
  const urlInputId = useId();

  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-black px-5 pt-5 font-primary-bold"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button type="button" aria-label="Settings" className="text-[#b5b5b5]">
          <FiSettings aria-hidden="true" size={16} />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-[14px] text-[#8b9291]">
        <FiChevronUp aria-hidden="true" size={12} className="shrink-0" />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-2 text-[13.5px] leading-[16px] text-[#b2b2b1]">
        <FiChevronUp aria-hidden="true" size={14} className="shrink-0" />
        <span>Add New Design</span>
      </div>

      <div className="mt-[28px] flex items-center gap-4">
        <label
          htmlFor={tokenInputId}
          className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden="true" size={15} className="text-[#a4a4a3]" />
      </div>
      <input
        id={tokenInputId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] text-[#b0b0b0] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-4">
        <label
          htmlFor={urlInputId}
          className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden="true" size={15} className="text-[#a3a3a2]" />
      </div>
      <input
        id={urlInputId}
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] text-[#b0b0b0] placeholder:text-[#71726e]"
      />

      <div className="ml-6 mt-[23px] flex gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
