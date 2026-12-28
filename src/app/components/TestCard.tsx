import { IoSettingsOutline } from "react-icons/io5";
import { RiArrowUpSLine, RiInformationLine } from "react-icons/ri";

/**
 * TestCard — a self-contained reproduction of the "UI magician Agent" panel from
 * a Figma frame, used as a smoke test for the design-to-component path.
 *
 * It deliberately takes no props and holds no state: the frame shows a static
 * panel, so nothing here is wired to anything. Colours are the frame's own
 * values as arbitrary Tailwind classes, because this repo's `theme.colors` is
 * replaced by the Atlassian semantic set, which cannot express this dark panel.
 */
export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] overflow-hidden bg-[#1c1d17] font-primary">
    <div className="h-[9px] w-full bg-[#161613]" />

    <div className="px-5 pb-[62px] pt-[11px]">
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-xs text-[#b5b5b5]">
          UI magician Agent
        </span>
        <IoSettingsOutline
          aria-hidden="true"
          className="h-4 w-3.5 text-[#b5b5b5]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <RiArrowUpSLine
          aria-hidden="true"
          className="h-[5px] w-2 text-[#8b9291]"
        />
        <span className="font-primary text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-1.5">
        <RiArrowUpSLine
          aria-hidden="true"
          className="h-2 w-3 text-[#b2b2b1]"
        />
        <span className="font-primary-bold text-xs text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <label
        htmlFor="test-card-personal-access-token"
        className="mt-[28px] flex items-center gap-[10px]"
      >
        <span className="font-primary-bold text-2xs text-[#a4a4a3]">
          Personal Access Token
        </span>
        <RiInformationLine
          aria-hidden="true"
          className="h-[15px] w-[15px] text-[#a4a4a3]"
        />
      </label>
      <input
        id="test-card-personal-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] pl-[19px] font-primary text-2xs text-[#737470] outline-none placeholder:text-[#737470]"
      />

      <label
        htmlFor="test-card-design-url"
        className="mt-[11px] flex items-center gap-[10px]"
      >
        <span className="font-primary-bold text-2xs text-[#a3a3a2]">
          Design URL
        </span>
        <RiInformationLine
          aria-hidden="true"
          className="h-[15px] w-[15px] text-[#a3a3a2]"
        />
      </label>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] pl-[19px] font-primary text-2xs text-[#71726e] outline-none placeholder:text-[#71726e]"
      />

      <div className="mt-[21px] flex gap-[17px] pl-1">
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078] hover:bg-[#6f3113] active:bg-[#5c280f]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078] hover:bg-[#6f3113] active:bg-[#5c280f]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  </div>
);
