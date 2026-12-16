import { useId } from "react";
import cx from "classix";
import { IoIosArrowUp } from "react-icons/io";
import { MdOutlineInfo, MdOutlineSettings } from "react-icons/md";

/**
 * Smoke-test component built from a Figma frame. It is self-contained: no
 * props, no data and no interaction beyond native focus/hover. The frame's
 * palette sits outside this app's design tokens, so its colours are written as
 * one-off arbitrary values scoped to this file.
 */
export const TestCard = (): JSX.Element => {
  const tokenFieldId = useId();
  const designUrlFieldId = useId();

  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 py-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Open settings"
          className="flex items-center justify-center text-[#b5b5b5] duration-100 ease-linear hover:text-[#e0e0e0]"
        >
          <MdOutlineSettings size={16} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-[18px] flex items-center gap-2 font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
        <IoIosArrowUp size={9} className="shrink-0" aria-hidden="true" />
        From entire frame to a singl...
      </p>

      <h3 className="mt-[77px] flex items-center gap-1.5 font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        <IoIosArrowUp size={13} className="shrink-0" aria-hidden="true" />
        Add New Design
      </h3>

      <label htmlFor={tokenFieldId} className={cx(labelClass, "mt-7")}>
        Personal Access Token
        <MdOutlineInfo size={15} className="shrink-0" aria-hidden="true" />
      </label>
      <input
        id={tokenFieldId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(fieldClass, "mt-3 h-9 border border-[#a5adad]")}
      />

      <label htmlFor={designUrlFieldId} className={cx(labelClass, "mt-3")}>
        Design URL
        <MdOutlineInfo size={15} className="shrink-0" aria-hidden="true" />
      </label>
      <input
        id={designUrlFieldId}
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={cx(
          fieldClass,
          "mt-3 h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
        )}
      />

      <div className="mt-[22px] flex justify-end gap-[17px]">
        <button type="button" className={buttonClass}>
          Awesome
        </button>
        <button type="button" className={buttonClass}>
          Prepare
        </button>
      </div>

      <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const fieldClass =
  "w-full bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[14px] text-[#b5b5b5] placeholder:text-[#737470]";

const labelClass =
  "flex items-center gap-5 font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]";

const buttonClass =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078] duration-100 ease-linear hover:bg-[#9c4620] active:bg-[#6f3113]";
