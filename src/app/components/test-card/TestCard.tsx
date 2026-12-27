const ICONS = "/images/test-card";

/**
 * Static panel reproduced from the "UI magician Agent" Figma frame.
 * Smoke-test component: self-contained, takes no props, wired to nothing.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary-bold"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <img
          src={`${ICONS}/gear.png`}
          alt=""
          aria-hidden="true"
          width={14}
          height={16}
          className="mr-1 w-[14px]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-2 pl-[3px]">
        <img
          src={`${ICONS}/chevron-up.png`}
          alt=""
          aria-hidden="true"
          width={8}
          height={5}
          className="w-[8px]"
        />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-1.5 pl-1.5">
        <img
          src={`${ICONS}/chevron-down.png`}
          alt=""
          aria-hidden="true"
          width={12}
          height={8}
          className="w-[12px]"
        />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <img
          src={`${ICONS}/info-token.png`}
          alt=""
          aria-hidden="true"
          width={15}
          height={15}
          className="w-[15px]"
        />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-9 w-[211px] border border-[#A5ADAD] bg-[#272822] pl-[18px] text-[11.5px] leading-[13.92px] text-[#b0b0b0] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <img
          src={`${ICONS}/info-url.png`}
          alt=""
          aria-hidden="true"
          width={15}
          height={15}
          className="w-[15px]"
        />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-[18px] text-[10.5px] leading-[12.71px] text-[#b0b0b0] placeholder:text-[#71726e]"
      />

      <div className="mt-[21px] flex gap-[17px] pl-[24px]">
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded-[4px] bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded-[4px] bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
