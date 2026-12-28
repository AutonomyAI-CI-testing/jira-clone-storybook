import { useId } from "react";
import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings3Line,
} from "react-icons/ri";

/**
 * A self-contained card reproducing the "UI magician Agent" frame.
 *
 * It takes no props and reads no app state, so its colours are the frame's own
 * literal values rather than theme tokens: the frame is a fixed dark surface
 * that the theme-driven token set has no equivalent for.
 */
export const TestCard = (): JSX.Element => {
  const tokenFieldId = useId();
  const urlFieldId = useId();

  const fieldClassName =
    "h-9 w-full bg-[#272822] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]";

  const buttonClassName =
    "h-9 w-[85px] cursor-pointer rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]";

  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary-bold"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-4 text-[#B5B5B5]">
          UI magician Agent
        </span>
        <RiSettings3Line
          aria-hidden="true"
          size={16}
          className="text-[#B5B5B5]"
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <RiArrowUpSLine
          aria-hidden="true"
          size={16}
          className="text-[#8B9291]"
        />
        <span className="text-[11.5px] leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-16 flex items-center gap-2">
        <RiArrowUpSLine
          aria-hidden="true"
          size={16}
          className="text-[#B2B2B1]"
        />
        <span className="text-[13.5px] leading-4 text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7 flex items-center gap-6">
        <label
          htmlFor={tokenFieldId}
          className="text-[11.5px] leading-[14px] text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <RiInformationLine
          aria-hidden="true"
          size={15}
          className="text-[#A4A4A3]"
        />
      </div>

      <input
        id={tokenFieldId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={`${fieldClassName} mt-3 border border-[#A5ADAD] px-[19px]`}
      />

      <div className="mt-3 flex items-center gap-6">
        <label
          htmlFor={urlFieldId}
          className="text-[11.5px] leading-[14px] text-[#A3A3A2]"
        >
          Design URL
        </label>
        <RiInformationLine
          aria-hidden="true"
          size={15}
          className="text-[#A3A3A2]"
        />
      </div>

      <input
        id={urlFieldId}
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={`${fieldClassName} mt-3 border-2 border-[#929291] px-5 text-[10.5px] leading-[13px] text-[#71726E] placeholder:text-[#71726E]`}
      />

      <div className="mt-6 flex justify-center gap-4">
        <button type="button" className={buttonClassName}>
          Awesome
        </button>
        <button type="button" className={buttonClassName}>
          Prepare
        </button>
      </div>

      <span className="mt-11 text-[13.5px] leading-4 text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
