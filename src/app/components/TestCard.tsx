// Static reproduction of the "UI magician Agent" panel from the attached Figma
// frame (node 2:2). Self-contained: no props, no state, no data. The colours are
// the frame's own values rather than the app's theme tokens, because the panel
// is a standalone dark mock and no token in the design system sits close to it.
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#000000] px-5 py-5 font-primary"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button type="button" aria-label="Settings" className="shrink-0">
          <img
            src="/images/test-card/gear.png"
            alt=""
            className="h-4 w-[14px]"
          />
        </button>
      </div>

      {/* Collapsed row */}
      <div className="mt-[18px] flex min-w-0 items-center gap-2">
        <img
          src="/images/test-card/chevron-collapsed-row.png"
          alt=""
          className="h-[5px] w-2 shrink-0"
        />
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[77px] flex items-center gap-2">
        <img
          src="/images/test-card/chevron-add-new-design.png"
          alt=""
          className="h-2 w-3 shrink-0"
        />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-[6px]">
        <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <img
          src="/images/test-card/info-token.png"
          alt=""
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>
      <input
        readOnly
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-[211px] border border-[#a5adad] bg-[#272822] pl-[19px] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-[6px]">
        <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <img
          src="/images/test-card/info-url.png"
          alt=""
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>
      <input
        readOnly
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-[19px] text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="mt-[22px] flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};
