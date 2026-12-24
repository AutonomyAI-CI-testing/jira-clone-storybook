/**
 * Smoke-test component built from the "UI magician Agent" Figma frame.
 *
 * Self-contained by request: no props, no state, no data, and no existing file
 * in the repo depends on it. Geometry follows the frame at 1x (254x508), read
 * from its exported style guide rather than eyeballed from the image.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1c1c1c] px-5 pb-[62px] pt-5 font-primary"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button type="button" aria-label="Settings" className="shrink-0">
        <img
          src="/images/test-card/gear.png"
          alt=""
          width={14}
          height={16}
          className="block"
        />
      </button>
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex items-center gap-2">
      <img
        src="/images/test-card/chevron-collapse.png"
        alt=""
        width={8}
        height={5}
        className="block"
      />
      <span className="truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[75px] flex items-center gap-2">
      <img
        src="/images/test-card/chevron-section.png"
        alt=""
        width={12}
        height={8}
        className="block"
      />
      <span className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <img
          src="/images/test-card/info-token.png"
          alt=""
          width={15}
          height={15}
          className="block"
        />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2.5 h-[39px] w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] outline-none placeholder:text-[#737470]"
      />
    </div>

    {/* Design URL */}
    <div className="mt-2.5">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <img
          src="/images/test-card/info-url.png"
          alt=""
          width={15}
          height={15}
          className="block"
        />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-2 h-[41px] w-full border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] leading-[13px] text-[#71726e] outline-none placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-5 flex items-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <h2 className="mt-[47px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
