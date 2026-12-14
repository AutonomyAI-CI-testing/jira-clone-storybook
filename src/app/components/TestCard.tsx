// Reproduces the attached Figma frame ("UI magician Agent") as a self-contained
// panel. Its palette has no match among the repo's semantic colour tokens — the
// nearest are visibly different shades and the panel fill has no token at all —
// so the design's own values are used as arbitrary Tailwind values here.
// The design's typeface (Inter) is not available locally, so the repo's own
// Circular Std families stand in for it.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <img
          src="/images/test-card/gear.png"
          alt="Agent settings"
          width={14}
          height={16}
          className="mr-1"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <img
          src="/images/test-card/chevron-collapsed.png"
          alt=""
          width={8}
          height={5}
        />
        <span className="truncate font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <img
          src="/images/test-card/chevron-add-design.png"
          alt=""
          width={12}
          height={8}
        />
        <span className="font-primary text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-4">
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <img
          src="/images/test-card/info-token.png"
          alt="About the personal access token"
          width={15}
          height={15}
        />
      </div>

      <input
        type="text"
        aria-label="Personal Access Token"
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-[211px] rounded-none border border-[#A5ADAD] bg-[#272822] px-[19px] font-primary text-[11.5px] leading-[13.92px] text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-4">
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <img
          src="/images/test-card/info-url.png"
          alt="About the design URL"
          width={15}
          height={15}
        />
      </div>

      <input
        type="text"
        aria-label="Design URL"
        defaultValue="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] rounded-none border-2 border-[#929291] bg-[#272822] px-[19px] font-primary text-[10.5px] leading-[12.71px] text-[#71726e]"
      />

      <div className="ml-6 mt-[22px] flex gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[47px] font-primary text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
