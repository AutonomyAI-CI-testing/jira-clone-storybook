export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1c1d17] px-5 pb-[62px] pt-5 font-primary-bold"
    >
      <div className="flex items-start justify-between">
        <h2 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <img
          src="/images/test-card/gear.png"
          alt="Settings"
          width={14}
          height={16}
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <img
          src="/images/test-card/chevron-summary.png"
          alt=""
          width={8}
          height={5}
        />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[9px]">
        <img
          src="/images/test-card/chevron-section.png"
          alt=""
          width={12}
          height={8}
        />
        <h3 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      <label
        htmlFor="test-card-token"
        className="mt-[28px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
        <img
          src="/images/test-card/info-token.png"
          alt=""
          width={15}
          height={15}
        />
      </label>
      <input
        id="test-card-token"
        name="token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#737470]"
      />

      <label
        htmlFor="test-card-url"
        className="mt-[11px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
        <img
          src="/images/test-card/info-url.png"
          alt=""
          width={15}
          height={15}
        />
      </label>
      <input
        id="test-card-url"
        name="design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />

      <div className="ml-6 mt-[23px] flex gap-[17px]">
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

      <h3 className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};
