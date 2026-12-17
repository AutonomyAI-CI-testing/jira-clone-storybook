import { useId } from "react";
import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// The frame's own palette (pure black panel, brown buttons) has no semantic
// token in this app's theme, so these are literal values read from
// task/attachments/1/1-figma/style.md rather than token utilities.
const labelClass =
  "flex items-center gap-[6px] font-primary-bold text-[11.5px] leading-[14px]";
const inputClass =
  "w-full bg-[#272822] px-[19px] py-[10px] font-primary-bold outline-none";
const buttonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]";

export const TestCard = (): JSX.Element => {
  const tokenId = useId();
  const urlId = useId();

  return (
    <div
      id="testElem"
      className="w-[254px] bg-black px-5 py-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Agent settings"
          className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-full text-[#b5b5b5]"
        >
          <FiSettings aria-hidden="true" size={16} />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-[6px] text-[#8b9291]">
        <FiChevronUp aria-hidden="true" size={12} />
        <span className="font-primary-bold text-[11.5px] leading-[14px]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-[6px] text-[#b2b2b1]">
        <FiChevronUp aria-hidden="true" size={12} />
        <span className="font-primary-bold text-[13.5px] leading-[16px]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px]">
        <label htmlFor={tokenId} className={cx(labelClass, "text-[#a4a4a3]")}>
          Personal Access Token
          <FiInfo aria-hidden="true" size={15} className="text-[#a3a3a2]" />
        </label>
        <input
          id={tokenId}
          name="personalAccessToken"
          type="text"
          autoComplete="off"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className={cx(
            inputClass,
            "mt-[12px] border border-[#a5adad] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
          )}
        />
      </div>

      <div className="mt-[11px]">
        <label htmlFor={urlId} className={cx(labelClass, "text-[#a3a3a2]")}>
          Design URL
          <FiInfo aria-hidden="true" size={15} className="text-[#a3a3a2]" />
        </label>
        <input
          id={urlId}
          name="designUrl"
          type="text"
          autoComplete="off"
          placeholder="https://www.figma.com/file/:"
          className={cx(
            inputClass,
            "mt-[11px] border-2 border-[#929291] text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e]"
          )}
        />
      </div>

      <div className="mt-[21px] flex gap-[17px] pl-6">
        <button type="button" className={buttonClass}>
          Awesome
        </button>
        <button type="button" className={buttonClass}>
          Prepare
        </button>
      </div>

      <h2 className="mt-[48px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
