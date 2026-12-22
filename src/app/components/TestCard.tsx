import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

// Standalone smoke-test render of the "UI magician Agent" Figma frame. It is
// deliberately self-contained: no props, no state, no handlers. The panel is a
// fixed 254x508 frame, so every child is positioned at the offset the design
// file records rather than reflowed by a layout.
export const TestCard = (): JSX.Element => {
  return (
    <div id="testElem" className="relative h-[508px] w-[254px] bg-[#000000]">
      <span className="absolute left-[20px] top-[20px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>

      <IoSettingsOutline
        aria-hidden
        size={16}
        className="absolute left-[216px] top-[20px] text-[#b5b5b5]"
      />

      <IoChevronUp
        aria-hidden
        size={12}
        className="absolute left-[21px] top-[53px] text-[#b5b5b5]"
      />
      <span className="absolute left-[40px] top-[54px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>

      <IoChevronUp
        aria-hidden
        size={14}
        className="absolute left-[24px] top-[146px] text-[#b2b2b1]"
      />
      <span className="absolute left-[43px] top-[145px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>

      <label
        htmlFor="test-card-token"
        className="absolute left-[20px] top-[189px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className="absolute left-[173px] top-[187px] text-[#a4a4a3]"
      />
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="absolute left-[20px] top-[215px] h-[36px] w-[211px] border border-[#a5adad] bg-[#272822] pl-[19px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3] placeholder:text-[#737470]"
      />

      <label
        htmlFor="test-card-url"
        className="absolute left-[20px] top-[262px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className="absolute left-[100px] top-[260px] text-[#a3a3a2]"
      />
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="absolute left-[20px] top-[287px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-[20px] font-primary-bold text-[10.5px] leading-[12.71px] text-[#a3a3a2] placeholder:text-[#71726e]"
      />

      <button
        type="button"
        className="absolute left-[44px] top-[347px] flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="absolute left-[146px] top-[346px] flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>

      <span className="absolute left-[20px] top-[430px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};
