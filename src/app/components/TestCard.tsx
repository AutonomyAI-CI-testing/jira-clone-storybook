const iconBase = "/images/test-card";

export const TestCard = () => {
  return (
    <div id="testElem">
      <div className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary text-[#b5b5b5]">
        {/* Title row */}
        <div className="flex items-center justify-between px-5 pt-5">
          <span className="text-[13.5px] leading-[16.34px]">
            UI magician Agent
          </span>
          <img
            src={`${iconBase}/gear.png`}
            alt="Settings"
            className="h-4 w-[14px]"
          />
        </div>

        {/* Collapsible summary row */}
        <div className="mt-[18px] flex items-center gap-[9px] px-5">
          <img
            src={`${iconBase}/chevron-collapse.png`}
            alt="Collapse"
            className="h-[5px] w-2"
          />
          <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
            From entire frame to a singl...
          </span>
        </div>

        {/* Section header */}
        <div className="mt-[82px] flex items-center gap-[9px] px-5">
          <img
            src={`${iconBase}/chevron-section.png`}
            alt="Collapse section"
            className="h-2 w-3"
          />
          <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
            Add New Design
          </span>
        </div>

        {/* Personal Access Token field */}
        <div className="mt-[24px] flex items-center gap-[10px] px-5">
          <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
            Personal Access Token
          </span>
          <img
            src={`${iconBase}/info.png`}
            alt="About the personal access token"
            className="h-[15px] w-[15px]"
          />
        </div>
        <input
          type="text"
          readOnly
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          aria-label="Personal Access Token"
          className="mx-5 mt-[10px] h-9 w-[211px] border border-solid border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470] focus:outline-none"
        />

        {/* Design URL field */}
        <div className="mt-[15px] flex items-center gap-[10px] px-5">
          <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
            Design URL
          </span>
          <img
            src={`${iconBase}/info-2.png`}
            alt="About the design URL"
            className="h-[15px] w-[15px]"
          />
        </div>
        <input
          type="text"
          readOnly
          placeholder="https://www.figma.com/file/:"
          aria-label="Design URL"
          className="mx-5 mt-[10px] h-[37px] w-[211px] border-2 border-solid border-[#929291] bg-[#272822] px-[20px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e] focus:outline-none"
        />

        {/* Actions */}
        <div className="mt-[22px] flex items-center gap-[17px] px-5">
          <button
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            Awesome
          </button>
          <button
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            Prepare
          </button>
        </div>

        {/* Footer heading */}
        <span className="mt-[42px] px-5 text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
          Recent Breakdowns
        </span>
      </div>
    </div>
  );
};
