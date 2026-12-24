import { FaChevronUp } from "react-icons/fa";
import { IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";

/**
 * A one-off reproduction of a Figma frame, built to smoke-test the
 * design-to-component path. It is deliberately self-contained: no props, no
 * state, no handlers, and no other file in the app is touched.
 *
 * The frame's own colours are written as Tailwind arbitrary values rather than
 * the app's semantic tokens, so the card looks like the design under every
 * theme.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] min-h-[508px] flex-col bg-[#000000] px-5 pb-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5] font-primary-black">
        UI magician Agent
      </span>
      <IoSettingsOutline aria-hidden="true" className="text-[#b5b5b5]" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FaChevronUp aria-hidden="true" className="text-[#8b9291]" size={9} />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <FaChevronUp aria-hidden="true" className="text-[#b2b2b1]" size={9} />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1] font-primary-black">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center gap-5">
      <label
        htmlFor="testElem-token"
        className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="text-[#a4a4a3]"
        size={15}
      />
    </div>

    <input
      id="testElem-token"
      readOnly
      defaultValue="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-[211px] border border-[#a5adad] bg-[#272822] pl-[19px] text-[11.5px] leading-[13.92px] text-[#737470] outline-none"
    />

    <div className="mt-[11px] flex items-center gap-5">
      <label
        htmlFor="testElem-url"
        className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="text-[#a3a3a2]"
        size={15}
      />
    </div>

    <input
      id="testElem-url"
      readOnly
      defaultValue="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-5 text-[10.5px] leading-[12.71px] text-[#71726e] outline-none"
    />

    <div className="mt-5 flex justify-end gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-12 text-[13.5px] leading-[16.34px] text-[#b0b0b0] font-primary-black">
      Recent Breakdowns
    </span>
  </div>
);
