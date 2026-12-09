const ACTION_BUTTONS: readonly string[] = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 py-5"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <img
        src="/images/test-card/gear.png"
        alt="Settings"
        className="h-4 w-[14px]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <img
        src="/images/test-card/chevron-small.png"
        alt=""
        className="h-[5px] w-2"
      />
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="ml-[6px] mt-[77px] flex items-center gap-[5px]">
      <img src="/images/test-card/chevron.png" alt="" className="h-2 w-3" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="relative mt-[28px] flex items-center">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <img
        src="/images/test-card/info.png"
        alt="Where to find your personal access token"
        className="absolute left-[153px] h-[15px] w-[15px]"
      />
    </div>
    <div className="mt-3 flex h-9 w-full items-center border border-[#a5adad] bg-[#272822] px-[19px]">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="relative mt-[11px] flex items-center">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <img
        src="/images/test-card/info.png"
        alt="The Figma file URL to import"
        className="absolute left-20 h-[15px] w-[15px]"
      />
    </div>
    <div className="mt-[11px] flex h-[37px] w-full items-center border-2 border-[#929291] bg-[#272822] px-5">
      <span className="font-primary-bold text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      {ACTION_BUTTONS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
