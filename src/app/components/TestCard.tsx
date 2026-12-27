import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test card: a static rendering of the "UI magician Agent" settings
 * panel from the attached Figma frame.
 *
 * Self-contained and prop-less on purpose — it exists to prove the path from
 * a Figma frame to a rendered component, not to be wired into the app. The
 * colours below are the frame's own dark palette, which the repo's semantic
 * tokens (a light theme) cannot express, so they are written as literals and
 * confined to this file.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] font-primary text-[11.5px] leading-[14px] text-[#A4A4A3]"
    >
      {/* Title and settings row */}
      <div className="bg-[#0D0D0D] px-5 pb-[26px] pt-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-primary-bold text-[13.5px] leading-[16px] text-[#B5B5B5]">
            UI magician Agent
          </h2>
          <FiSettings
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#8B9291]"
          />
        </div>

        <div className="mt-[18px] flex items-center gap-2 text-[#8B9291]">
          <FiChevronUp aria-hidden="true" className="h-2 w-2 shrink-0" />
          <span className="truncate">From entire frame to a single component</span>
        </div>
      </div>

      {/* Add New Design form */}
      <div className="px-5 pb-[62px] pt-[51px]">
        <div className="flex items-center gap-[5px] font-primary-bold text-[13.5px] leading-[16px] text-[#B2B2B1]">
          <FiChevronUp aria-hidden="true" className="h-3 w-2 shrink-0" />
          <span>Add New Design</span>
        </div>

        <label
          htmlFor="test-card-access-token"
          className="mt-[28px] flex items-center gap-2 font-primary-bold text-[#A4A4A3]"
        >
          <span>Personal Access Token</span>
          <FiInfo
            aria-hidden="true"
            className="h-[15px] w-[15px] shrink-0"
          />
        </label>
        <input
          id="test-card-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-3 text-[#B5B5B5] placeholder:text-[#737470]"
        />

        <label
          htmlFor="test-card-design-url"
          className="mt-[11px] flex items-center gap-2 font-primary-bold text-[#A3A3A2]"
        >
          <span>Design URL</span>
          <FiInfo
            aria-hidden="true"
            className="h-[15px] w-[15px] shrink-0"
          />
        </label>
        <input
          id="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-[11px] h-9 w-full border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] text-[#B5B5B5] placeholder:text-[10.5px] placeholder:text-[#71726E]"
        />

        <div className="mt-[23px] ml-6 flex gap-[17px]">
          <button
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[#8C8078]"
          >
            Awesome
          </button>
          <button
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[#8C8078]"
          >
            Prepare
          </button>
        </div>

        <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16px] text-[#B0B0B0]">
          Recent Breakdowns
        </h3>
      </div>
    </div>
  );
};

export default TestCard;
