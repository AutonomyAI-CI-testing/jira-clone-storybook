export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-black px-5 pb-[62px] pt-5">
    {/* Header */}
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <img src="/images/test-card/gear.png" alt="" width={14} height={16} />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <img
        src="/images/test-card/chevron-summary.png"
        alt=""
        width={8}
        height={5}
      />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[75px] flex items-center gap-[5px] pl-[6px]">
      <img
        src="/images/test-card/chevron-section.png"
        alt=""
        width={12}
        height={8}
      />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[24px] flex items-center gap-5">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <img
        src="/images/test-card/info-token.png"
        alt=""
        width={15}
        height={15}
      />
    </div>
    <div className="mt-[9px] flex h-[39px] w-full items-center border border-[#a5adad] bg-[#272822] px-[19px]">
      <span className="text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    {/* Design URL */}
    <div className="mt-[10px] flex items-center gap-4">
      <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <img src="/images/test-card/info-url.png" alt="" width={15} height={15} />
    </div>
    <div className="mt-[9px] flex h-[41px] w-full items-center border-2 border-[#929291] bg-[#272822] px-5">
      <span className="text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    {/* Actions */}
    <div className="mt-[18px] flex gap-[17px] pl-[24px]">
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <h2 className="mt-[49px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
