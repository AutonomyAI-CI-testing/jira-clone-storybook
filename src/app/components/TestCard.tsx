import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

// A one-off reproduction of a Figma frame: the "UI magician Agent" settings
// panel. It is deliberately self-contained and static — no props, no state, no
// handlers — and nothing in the app renders it.
//
// The colours are the design's own literals rather than the semantic tokens.
// Every value in the frame sits visibly away from the nearest token (the
// panel's near-black has none in range at all), so substituting the closest
// token would change what is on screen and re-tint with the active theme.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-[20px] pb-[62px] pt-[20px] font-primary"
    >
      <div className="flex items-start justify-between">
        <h1 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <HiOutlineCog
          aria-hidden
          size={16}
          className="shrink-0 text-[#b5b5b5]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[8px] pl-[3px]">
        <HiOutlineChevronUp
          aria-hidden
          size={10}
          className="shrink-0 text-[#8b9291]"
        />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[8px] pl-[3px]">
        <HiOutlineChevronUp
          aria-hidden
          size={12}
          className="shrink-0 text-[#b2b2b1]"
        />
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      <div className="mt-[28px] flex items-center gap-[10px]">
        <label
          htmlFor="test-card-access-token"
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <HiOutlineInformationCircle
          aria-hidden
          size={15}
          className="shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="test-card-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] block h-[36px] w-[211px] rounded-none border border-[#a5adad] bg-[#272822] px-[18px] text-[11.5px] text-[#b5b5b5] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-[10px]">
        <label
          htmlFor="test-card-design-url"
          className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <HiOutlineInformationCircle
          aria-hidden
          size={15}
          className="shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] block h-[37px] w-[211px] rounded-none border-2 border-[#929291] bg-[#272822] px-[18px] text-[11.5px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />

      <div className="mt-[20px] flex gap-[15px] pl-[23px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
