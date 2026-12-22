import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";
import { Button } from "@app/components/button/button";

/**
 * Standalone render of the "UI magician Agent" panel from the Figma test frame.
 *
 * The frame carries its own warm dark palette, which has no equivalent in the
 * app's semantic tokens (every candidate token is a visibly different shade),
 * so the colours below are the frame's own values rather than theme tokens.
 * The two buttons do come from the shared design system, so they keep the
 * hover / pressed / focus behaviour the rest of the app has.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1b1c16] px-5 pb-[62px] pt-5 font-[Inter,sans-serif]"
    >
      {/* Title */}
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FaCog aria-hidden="true" className="h-4 w-[14px] text-[#b5b5b5]" />
      </div>

      {/* Collapsed description */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <FaChevronUp
          aria-hidden="true"
          className="h-[5px] w-2 shrink-0 text-[#8b9291]"
        />
        <span className="min-w-0 truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center gap-[7px]">
        <FaChevronUp
          aria-hidden="true"
          className="h-2 w-3 shrink-0 text-[#b2b2b1]"
        />
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-[9px]">
        <label
          htmlFor="personal-access-token"
          className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FaInfoCircle
          aria-hidden="true"
          className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="personal-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-[39px] w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] font-semibold leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-[10px] flex items-center gap-[9px]">
        <label
          htmlFor="design-url"
          className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FaInfoCircle
          aria-hidden="true"
          className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[9px] h-[41px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] font-semibold leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="mt-5 flex justify-center gap-[17px]">
        <Button
          color="warning"
          variant="contained"
          className="h-[37px] w-[85px] text-[11.5px]"
        >
          Awesome
        </Button>
        <Button
          color="warning"
          variant="contained"
          className="h-[37px] w-[85px] text-[11.5px]"
        >
          Prepare
        </Button>
      </div>

      {/* Recent Breakdowns */}
      <h2 className="mt-[47px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
