import { FiSettings } from "react-icons/fi";
import { IoChevronUp, IoInformationCircleOutline } from "react-icons/io5";

// Static rendering of the "UI magician Agent" Figma frame. Self-contained: no
// props and no data — the inputs and buttons are here to match the design, not
// to submit anything yet.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-[20px] pb-[20px] pt-[20px] font-[Inter,sans-serif] text-[11.5px] font-semibold text-[#a4a4a3]"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-[13.5px] text-[#b5b5b5]">UI magician Agent</h1>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-[16px] w-[14px] cursor-pointer items-center justify-center text-[#b5b5b5]"
        >
          <FiSettings className="h-[16px] w-[14px]" aria-hidden="true" />
        </button>
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-[12px]">
        <IoChevronUp
          className="h-[8px] w-[8px] text-[#8b9291]"
          aria-hidden="true"
        />
        <span className="text-[#8b9291]">From entire frame to a singl...</span>
      </div>

      {/* Add New Design */}
      <div className="mt-[75px] flex items-center gap-[12px]">
        <IoChevronUp
          className="h-[12px] w-[12px] text-[#b2b2b1]"
          aria-hidden="true"
        />
        <h2 className="text-[13.5px] text-[#b2b2b1]">Add New Design</h2>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-[24px]">
        <label htmlFor="test-card-access-token" className="text-[#a4a4a3]">
          Personal Access Token
        </label>
        <IoInformationCircleOutline
          className="h-[15px] w-[15px] text-[#a4a4a3]"
          aria-hidden="true"
        />
      </div>
      <input
        id="test-card-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-[36px] w-[211px] rounded-none border border-[#a5adad] bg-[#272822] pl-[19px] text-[11.5px] text-[#a4a4a3] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-[24px]">
        <label htmlFor="test-card-design-url" className="text-[#a3a3a2]">
          Design URL
        </label>
        <IoInformationCircleOutline
          className="h-[15px] w-[15px] text-[#a3a3a2]"
          aria-hidden="true"
        />
      </div>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] rounded-none border-2 border-[#929291] bg-[#272822] pl-[20px] text-[10.5px] text-[#a3a3a2] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="mt-[21px] flex gap-[17px] pl-[24px]">
        <button type="button" className={actionButtonClass}>
          Awesome
        </button>
        <button type="button" className={actionButtonClass}>
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <h2 className="mt-[45px] text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const actionButtonClass =
  "flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] text-[11.5px] text-[#8c8078]";
