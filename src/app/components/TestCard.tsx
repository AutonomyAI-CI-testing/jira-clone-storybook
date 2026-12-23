/**
 * Smoke-test component: a static reproduction of a Figma frame ("UI magician
 * Agent"), used to check that a design frame can be rendered inside this app.
 *
 * It is deliberately self-contained: no props, no state, no data and no
 * behaviour. The fields and buttons are the design's shapes, not working
 * controls.
 *
 * The frame's palette is its own (warm dark neutrals) and has no counterpart in
 * this repo's semantic tokens, so its literal values are used as Tailwind
 * arbitrary values here.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <img
        src="/images/test-card/Image_5.png"
        alt="Settings"
        className="h-4 w-[14px]"
      />
    </div>

    <div className="mt-[18px] ml-[3px] flex items-center gap-[9px]">
      <img
        src="/images/test-card/Image_4.png"
        alt=""
        aria-hidden="true"
        className="h-[5px] w-2"
      />
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] ml-[6px] flex items-center gap-[5px]">
      <img
        src="/images/test-card/Image_2.png"
        alt=""
        aria-hidden="true"
        className="h-2 w-3"
      />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-[9px]">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#A4A4A3]">
        Personal Access Token
      </span>
      <img
        src="/images/test-card/Image_3.png"
        alt="More information"
        className="h-[15px] w-[15px]"
      />
    </div>

    <div className="mt-[10px] flex h-9 w-[211px] items-center border border-[#A5ADAD] bg-[#272822] pl-5">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[10px] flex items-center gap-[9px]">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#A3A3A2]">
        Design URL
      </span>
      <img
        src="/images/test-card/Image.png"
        alt="More information"
        className="h-[15px] w-[15px]"
      />
    </div>

    <div className="mt-[9px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-5">
      <span className="font-primary-bold text-[10.5px] leading-[13px] text-[#71726E]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[18px] ml-6 flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px] font-primary-bold text-[13.5px] leading-[16px] text-[#B0B0B0]">
      Recent Breakdowns
    </div>
  </div>
);
