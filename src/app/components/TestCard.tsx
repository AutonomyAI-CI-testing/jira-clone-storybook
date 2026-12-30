/**
 * Smoke test: a static render of the Figma "UI magician Agent" frame
 * (254x508). Self-contained, takes no props, has no behaviour.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] overflow-hidden bg-[#1C1D17] font-primary"
  >
    <div className="h-[9px] w-full bg-black" />

    <div className="px-5">
      <div className="mt-[11px] flex items-center justify-between">
        <span className="text-xs text-[#b5b5b5]">UI magician Agent</span>
        <img
          src="/images/test-card/settings.png"
          alt="Settings"
          className="h-[16px] w-[14px]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <img
          src="/images/test-card/chevron-collapse.png"
          alt=""
          className="h-[5px] w-[8px]"
        />
        <span className="text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px]">
        <img
          src="/images/test-card/chevron-section.png"
          alt=""
          className="h-[8px] w-[12px]"
        />
        <span className="text-xs text-[#b2b2b1]">Add New Design</span>
      </div>

      <div className="mt-[26px] flex items-center gap-[6px]">
        <span className="text-2xs text-[#a4a4a3]">Personal Access Token</span>
        <img
          src="/images/test-card/info-token.png"
          alt="About the personal access token"
          className="h-[15px] w-[15px]"
        />
      </div>
      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] block h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-2xs text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[9px] flex items-center gap-[6px]">
        <span className="text-2xs text-[#a3a3a2]">Design URL</span>
        <img
          src="/images/test-card/info-url.png"
          alt="About the design URL"
          className="h-[15px] w-[15px]"
        />
      </div>
      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] block h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-2xs text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px] pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-[46px] text-xs text-[#b0b0b0]">Recent Breakdowns</div>
    </div>
  </div>
);
