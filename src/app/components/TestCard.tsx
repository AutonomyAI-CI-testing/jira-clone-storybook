/**
 * Static reproduction of the "UI magician Agent" panel from the Figma frame
 * (Test Page - Simple). Self-contained: no props, no state, no behaviour.
 *
 * The frame brings its own dark palette, which has no equivalent in this
 * repo's semantic tokens, so the colours are the design's literal values.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary-bold"
  >
    {/* Title row */}
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <img
        src="/images/test-card/gear.png"
        alt=""
        className="mt-px h-4 w-[14px]"
      />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex items-center gap-2">
      <img
        src="/images/test-card/chevron-row.png"
        alt=""
        className="h-[5px] w-2"
      />
      <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="ml-1.5 mt-[77px] flex items-center gap-2">
      <img
        src="/images/test-card/chevron-section.png"
        alt=""
        className="h-2 w-3"
      />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[28px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <img
        src="/images/test-card/info-token.png"
        alt=""
        className="h-[15px] w-[15px]"
      />
    </div>
    <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] px-[19px]">
      <span className="text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    {/* Design URL */}
    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <img
        src="/images/test-card/info-url.png"
        alt=""
        className="h-[15px] w-[15px]"
      />
    </div>
    <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
      <span className="text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    {/* Actions */}
    <div className="mt-[23px] flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
