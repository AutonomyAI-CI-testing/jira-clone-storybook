export const TestCard = (): JSX.Element => {
  return (
    <div id="testElem" className="w-[254px] bg-[#1b1c16] p-5 font-primary">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </span>
        <img
          src="/images/test-card/gear.png"
          alt=""
          aria-hidden
          className="h-4 w-[14px]"
        />
      </div>

      {/* Collapsed frame summary */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <img
          src="/images/test-card/chevron-sm.png"
          alt=""
          aria-hidden
          className="h-[5px] w-2"
        />
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section header */}
      <div className="mt-[77px] flex items-center gap-[9px]">
        <img
          src="/images/test-card/chevron.png"
          alt=""
          aria-hidden
          className="h-2 w-3"
        />
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[44px]">
        <div className="flex items-center gap-4">
          <label
            htmlFor="test-card-personal-access-token"
            className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <img
            src="/images/test-card/info.png"
            alt=""
            aria-hidden
            className="h-[15px] w-[15px]"
          />
        </div>
        <input
          id="test-card-personal-access-token"
          name="test-card-personal-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxxxx"
          className="mt-[10px] h-[39px] w-full border border-[#a4a8a8] bg-[#272822] px-5 font-primary-bold text-[11.5px] text-[#b0b0b0] placeholder:text-[#737470]"
        />
      </div>

      {/* Design URL */}
      <div className="mt-[24px]">
        <div className="flex items-center gap-4">
          <label
            htmlFor="test-card-design-url"
            className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <img
            src="/images/test-card/info.png"
            alt=""
            aria-hidden
            className="h-[15px] w-[15px]"
          />
        </div>
        <input
          id="test-card-design-url"
          name="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-[9px] h-[41px] w-full border-2 border-[#919291] bg-[#272822] px-5 font-primary-bold text-[10.5px] text-[#b0b0b0] placeholder:text-[#71726e]"
        />
      </div>

      {/* Actions */}
      <div className="mt-5 flex justify-end gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
