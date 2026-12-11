import {
  MdOutlineInfo,
  MdOutlineKeyboardArrowUp,
  MdOutlineSettings,
} from "react-icons/md";

/**
 * Smoke-test component: a self-contained render of the "UI magician Agent"
 * settings panel from the referenced Figma frame.
 *
 * Colours and sizes are the design's own values (no semantic token covers this
 * palette), and the design's Inter is substituted with the repo's type families.
 * Takes no props and holds no state.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1c1d17] p-5 text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <MdOutlineSettings
          size={16}
          className="text-[#b5b5b5]"
          aria-hidden="true"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <MdOutlineKeyboardArrowUp
          size={12}
          className="text-[#8b9291]"
          aria-hidden="true"
        />
        <span className="truncate font-primary-bold text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <MdOutlineKeyboardArrowUp
          size={14}
          className="text-[#b2b2b1]"
          aria-hidden="true"
        />
        <span className="font-primary-bold text-[13.5px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-5">
        <span className="font-primary-bold text-[11.5px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <MdOutlineInfo
          size={15}
          className="text-[#a4a4a3]"
          aria-hidden="true"
        />
      </div>
      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 box-border h-9 w-full border-2 border-[#a5adad] bg-[#272822] px-4 font-primary text-[11.5px] text-[#b5b5b5] outline-none placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-5">
        <span className="font-primary-bold text-[11.5px] text-[#a3a3a2]">
          Design URL
        </span>
        <MdOutlineInfo
          size={15}
          className="text-[#a3a3a2]"
          aria-hidden="true"
        />
      </div>
      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/"
        className="mt-3 box-border h-[37px] w-full border-4 border-[#929291] bg-[#272822] px-4 font-primary text-[11.5px] text-[#b5b5b5] outline-none placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex justify-end gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[47px] font-primary-bold text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
