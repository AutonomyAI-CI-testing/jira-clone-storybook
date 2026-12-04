import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

// Smoke-test component: reproduces the "UI magician Agent" Figma panel 1:1 in
// Tailwind. Colours and type sizes come from the frame's style guide and are
// deliberately literal — this panel's near-black surfaces and burnt-orange
// buttons have no equivalent in the app's semantic token layer.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-black px-5 pt-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="flex cursor-pointer items-center justify-center"
      >
        <IoSettingsOutline aria-hidden size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <IoChevronUp aria-hidden size={8} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] text-[#b2b2b1]">
      <IoChevronUp aria-hidden size={12} />
      <span>Add New Design</span>
    </div>

    <label
      htmlFor="test-card-token"
      className="mt-[28px] flex items-center gap-[18px] text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
    >
      <span>Personal Access Token</span>
      <IoInformationCircleOutline aria-hidden size={15} />
    </label>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
    />

    <label
      htmlFor="test-card-design-url"
      className="mt-[11px] flex items-center gap-[18px] text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
    >
      <span>Design URL</span>
      <IoInformationCircleOutline aria-hidden size={15} />
    </label>
    <input
      id="test-card-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="ml-[24px] mt-[23px] flex items-center gap-[17px]">
      <button
        type="button"
        className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</span>
  </div>
);
