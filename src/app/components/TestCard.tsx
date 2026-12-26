const INFO_ICON = "/images/test-card/info.png";

const infoIconClass = "h-[15px] w-[15px]";

const buttonClass =
  "h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#000000] px-5 py-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-black text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </span>
        <img
          src="/images/test-card/gear.png"
          alt="Settings"
          className="h-4 w-[14px]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <img
          src="/images/test-card/chevron-small.png"
          alt=""
          className="h-[5px] w-2"
        />
        <span className="truncate font-primary-light text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <img
          src="/images/test-card/chevron-large.png"
          alt=""
          className="h-2 w-3"
        />
        <span className="font-primary-black text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[26px] flex items-center gap-[46px]">
        <span className="font-primary-light text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <img src={INFO_ICON} alt="More information" className={infoIconClass} />
      </div>

      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[13px] h-9 w-full border border-[#a5adad] bg-[#272822] pl-[19px] font-primary-light text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-[42px]">
        <span className="font-primary-light text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <img src={INFO_ICON} alt="More information" className={infoIconClass} />
      </div>

      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[10px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] pl-5 font-primary-light text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px] pl-6">
        <button type="button" className={buttonClass}>
          Awesome
        </button>
        <button type="button" className={buttonClass}>
          Prepare
        </button>
      </div>

      <span className="mt-[47px] font-primary-black text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
