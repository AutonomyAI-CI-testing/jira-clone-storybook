import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * Smoke test: a static rendering of the "UI magician Agent" Figma frame.
 *
 * Self-contained and prop-less by design — it reads no data and writes none.
 * Colours are the frame's own values rather than the app's semantic tokens
 * because the frame's black/orange palette has no token in this repo; see the
 * task plan. Text sizes and spacing approximate the frame (style.md).
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[1.2] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Settings"
          className="flex items-center justify-center rounded text-[#b5b5b5]"
        >
          <IoSettingsOutline size={16} />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-[14px] pl-[3px]">
        <IoChevronUpOutline size={10} aria-hidden="true" />
        <span className="truncate text-[11.5px] leading-[1.2] text-[#8b9291]">
          From entire frame to a single component
        </span>
      </div>

      <div className="mt-16 flex items-center gap-[14px] pl-[3px]">
        <IoChevronUpOutline size={12} aria-hidden="true" />
        <span className="font-primary-bold text-[13.5px] leading-[1.2] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-4">
          <span className="text-[11.5px] leading-[1.2] text-[#a4a4a3]">
            Personal Access Token
          </span>
          <IoInformationCircleOutline
            size={15}
            aria-hidden="true"
            className="text-[#a4a4a3]"
          />
        </div>
        <input
          type="text"
          aria-label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-4">
          <span className="text-[11.5px] leading-[1.2] text-[#a3a3a2]">
            Design URL
          </span>
          <IoInformationCircleOutline
            size={15}
            aria-hidden="true"
            className="text-[#a3a3a2]"
          />
        </div>
        <input
          type="text"
          aria-label="Design URL"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-6 flex gap-[17px] pl-1">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-12 font-primary-bold text-[13.5px] leading-[1.2] text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};
