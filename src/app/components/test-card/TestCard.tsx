import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const BUTTON_CLASS =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]";

const BUTTON_LABELS = ["Awesome", "Prepare"];

/**
 * Static reproduction of the "Add New Design" Figma frame, kept self-contained
 * for design-to-component smoke testing: it takes no props and holds no state.
 * Its colours are the design's own values, which have no matching design token.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5"
    >
      <div className="flex items-start justify-between">
        <h1 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <FiSettings
          aria-hidden="true"
          className="shrink-0 text-[#b5b5b5]"
          size={16}
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <FiChevronUp
          aria-hidden="true"
          className="shrink-0 text-[#8b9291]"
          size={10}
        />
        <p className="truncate font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <FiChevronUp
          aria-hidden="true"
          className="shrink-0 text-[#b2b2b1]"
          size={13}
        />
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      <label
        className="mt-[28px] flex items-center gap-[6px]"
        htmlFor="test-card-access-token"
      >
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FiInfo
          aria-hidden="true"
          className="shrink-0 text-[#a4a4a3]"
          size={15}
        />
      </label>
      <input
        className="mt-[11px] h-9 w-full border border-[#a5adad] bg-[#272822] px-[18px] font-primary text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
        id="test-card-access-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        type="text"
      />

      <label
        className="mt-[11px] flex items-center gap-[6px]"
        htmlFor="test-card-design-url"
      >
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <FiInfo
          aria-hidden="true"
          className="shrink-0 text-[#a3a3a2]"
          size={15}
        />
      </label>
      <input
        className="mt-[10px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] font-primary text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
        id="test-card-design-url"
        placeholder="https://www.figma.com/file/:"
        type="text"
      />

      <div className="mt-[22px] flex items-center justify-center gap-[17px] pl-6">
        {BUTTON_LABELS.map((label) => (
          <button className={BUTTON_CLASS} key={label} type="button">
            {label}
          </button>
        ))}
      </div>

      <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};
