// Standalone smoke-test card reproducing the "UI magician Agent" Figma frame.
// The frame has its own fixed dark palette that is unrelated to the app's themed
// semantic tokens, so the design's literal values are used on purpose here.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-[18px] pb-[40px] pt-[20px] font-primary-bold"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-[13.5px] leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </h1>
        <img
          src="/images/test-card/settings-gear.png"
          alt=""
          aria-hidden="true"
          className="h-4 w-[14px]"
        />
      </div>

      <p className="mt-[18px] flex items-center gap-[9px] pl-[5px] text-[11.5px] leading-[14px] text-[#8B9291]">
        <img
          src="/images/test-card/chevron-row.png"
          alt=""
          aria-hidden="true"
          className="h-[5px] w-2"
        />
        From entire frame to a singl…
      </p>

      <h2 className="mt-[77px] flex items-center gap-[5px] text-[13.5px] leading-[16px] text-[#B2B2B1]">
        <img
          src="/images/test-card/chevron-section.png"
          alt=""
          aria-hidden="true"
          className="h-2 w-3"
        />
        Add New Design
      </h2>

      <div className="mt-[28px] flex flex-col gap-[13px] pl-[2px]">
        <span className="flex items-center gap-[10px] text-[11.5px] leading-[14px] text-[#A4A4A3]">
          Personal Access Token
          <img
            src="/images/test-card/info-token.png"
            alt=""
            aria-hidden="true"
            className="h-[15px] w-[15px]"
          />
        </span>
        <div className="flex h-9 items-center border border-[#A5ADAD] bg-[#272822] pl-[19px]">
          <span className="text-[11.5px] leading-[14px] text-[#737470]">
            figd_xxxxxxxxxxxxxxxxxx
          </span>
        </div>
      </div>

      <div className="mt-[11px] flex flex-col gap-[12px] pl-[2px]">
        <span className="flex items-center gap-[10px] text-[11.5px] leading-[14px] text-[#A3A3A2]">
          Design URL
          <img
            src="/images/test-card/info-url.png"
            alt=""
            aria-hidden="true"
            className="h-[15px] w-[15px]"
          />
        </span>
        <div className="flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] pl-[19px]">
          <span className="text-[10.5px] leading-[13px] text-[#71726E]">
            https://www.figma.com/file/:
          </span>
        </div>
      </div>

      <div className="mt-[21px] flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[48px] text-[13.5px] leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
