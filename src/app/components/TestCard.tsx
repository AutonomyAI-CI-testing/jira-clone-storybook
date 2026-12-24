import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

// One-off reproduction of an external Figma frame ("UI magician Agent"), used
// as a smoke test of the design-to-component path. Self-contained by design:
// no props, no data, no context. The frame's own values are kept as literals
// because it is an external design outside this repo's token system.
const buttonStyle =
  "h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[13.5px] leading-[16.34px]">UI magician Agent</h2>
        <button
          type="button"
          aria-label="Open settings"
          className="shrink-0 text-[#B5B5B5]"
        >
          <HiOutlineCog size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-[7px]">
        <HiChevronUp size={12} aria-hidden="true" className="shrink-0" />
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#8B9291]">
          From entire frame to a single component
        </span>
      </div>

      <div className="mt-[75px] flex items-center gap-[5px]">
        <HiChevronUp size={12} aria-hidden="true" className="shrink-0" />
        <h3 className="text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
          Add New Design
        </h3>
      </div>

      <label
        htmlFor="test-card-token"
        className="mt-[28px] flex items-center justify-between text-[11.5px] leading-[13.92px] text-[#A4A4A3]"
      >
        <span>Personal Access Token</span>
        <HiOutlineInformationCircle size={15} aria-hidden="true" />
      </label>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]"
      />

      <label
        htmlFor="test-card-url"
        className="mt-[11px] flex items-center justify-between text-[11.5px] leading-[13.92px] text-[#A3A3A2]"
      >
        <span>Design URL</span>
        <HiOutlineInformationCircle size={15} aria-hidden="true" />
      </label>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[9px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] leading-[12.71px] text-[#71726E] outline-none placeholder:text-[#71726E]"
      />

      <div className="mt-[21px] flex gap-[17px] pl-6">
        <button type="button" className={buttonStyle}>
          Awesome
        </button>
        <button type="button" className={buttonStyle}>
          Prepare
        </button>
      </div>

      <h3 className="mt-[48px] text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};
