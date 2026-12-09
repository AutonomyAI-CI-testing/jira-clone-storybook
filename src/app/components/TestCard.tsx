import chevronIcon from "./test-card/chevron.png";
import chevronSmallIcon from "./test-card/chevron-small.png";
import gearIcon from "./test-card/gear.png";
import infoIcon from "./test-card/info.png";

/**
 * Self-contained component built from a Figma frame, used as a smoke test for
 * the design-to-component path. It takes no props and no route renders it, so
 * it carries the frame's own colours as literal values instead of design
 * system tokens.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1C1D17] px-5 pt-5 font-primary-bold"
    >
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-4 text-[#B5B5B5]">
          UI magician Agent
        </span>
        <img
          src={gearIcon}
          alt=""
          width={14}
          height={16}
          className="shrink-0"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <img src={chevronSmallIcon} alt="" width={8} height={5} />
        <span className="text-[11.5px] leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[62px] flex h-[47px] items-center gap-[5px]">
        <img src={chevronIcon} alt="" width={12} height={8} />
        <span className="text-[13.5px] leading-4 text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-[11.5px] leading-[14px] text-[#A4A4A3]">
          Personal Access Token
        </span>
        <img src={infoIcon} alt="" width={15} height={15} />
      </div>

      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[18px] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center justify-between">
        <span className="text-[11.5px] leading-[14px] text-[#A3A3A2]">
          Design URL
        </span>
        <img src={infoIcon} alt="" width={15} height={15} />
      </div>

      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] text-[#71726E] placeholder:text-[#71726E]"
      />

      <div className="ml-6 mt-[22px] flex gap-[17px]">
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

      <span className="mt-[46px] text-[13.5px] leading-4 text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
