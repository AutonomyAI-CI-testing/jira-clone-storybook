import { IoSettingsOutline } from "react-icons/io5";
import { TbChevronUp, TbInfoCircle } from "react-icons/tb";

/**
 * Smoke-test card: a static, self-contained reproduction of the "UI magician
 * Agent" panel from the Figma frame (254x508). No props, no state, no data —
 * the fields are empty inputs showing their placeholders and the buttons have
 * no handlers.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary"
    >
      {/* Header */}
      <div className="flex h-4 items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Settings"
          className="flex items-center text-[#b5b5b5]"
        >
          <IoSettingsOutline size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Collapsed hint */}
      <div className="mt-[18px] flex h-[14px] items-center gap-[9px] pl-[3px]">
        <TbChevronUp
          size={8}
          aria-hidden="true"
          className="shrink-0 text-[#8b9291]"
        />
        <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex h-4 items-center gap-[5px] pl-[6px]">
        <TbChevronUp
          size={12}
          aria-hidden="true"
          className="shrink-0 text-[#b2b2b1]"
        />
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px]">
        <div className="flex h-[15px] items-center gap-[10px]">
          <label
            htmlFor="test-card-access-token"
            className="text-[11.5px] leading-[15px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <TbInfoCircle
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          id="test-card-access-token"
          name="test-card-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-[11px] h-9 w-full rounded-none border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] outline-none placeholder:text-[#737470]"
        />
      </div>

      {/* Design URL */}
      <div className="mt-[11px]">
        <div className="flex h-[15px] items-center gap-[10px]">
          <label
            htmlFor="test-card-design-url"
            className="text-[11.5px] leading-[15px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <TbInfoCircle
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          id="test-card-design-url"
          name="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-[10px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#71726e] outline-none placeholder:text-[#71726e]"
        />
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex gap-[17px] pl-[24px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <span className="mt-[47px] font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
