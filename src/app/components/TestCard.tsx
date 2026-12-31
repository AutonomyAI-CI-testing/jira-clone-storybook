import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Smoke test: a single self-contained reproduction of the "UI magician Agent"
 * Figma frame, built with Tailwind classes and no props. Its colours come from
 * the frame's own dark palette rather than the app's semantic tokens, so it is
 * intentionally outside the design system.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[1016px] w-[508px] flex-col bg-[#1C1D17] px-[40px] pb-[123px] pt-[40px] font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[27px] leading-[33px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <FaCog aria-hidden size={28} className="text-[#D0D0D0]" />
    </div>

    <div className="mt-[35px] flex items-center gap-[18px] pl-[6px]">
      <FaChevronUp aria-hidden size={16} className="text-[#8B9291]" />
      <span className="font-primary-bold text-[23px] leading-[28px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[149px] flex items-center gap-[14px] pl-[12px]">
      <FaChevronUp aria-hidden size={24} className="text-[#B2B2B1]" />
      <span className="font-primary-bold text-[27px] leading-[33px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[55px] flex items-center gap-[10px]">
      <span className="font-primary-bold text-[23px] leading-[28px] text-[#A4A4A3]">
        Personal Access Token
      </span>
      <FaInfoCircle aria-hidden size={30} className="text-[#A4A4A3]" />
    </div>

    <input
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[15px] h-[72px] w-full border border-[#A5ADAD] bg-[#272822] px-[20px] font-primary-bold text-[23px] text-[#737470] outline-none placeholder:text-[#737470]"
    />

    <div className="mt-[20px] flex items-center gap-[10px]">
      <span className="font-primary-bold text-[23px] leading-[28px] text-[#A3A3A2]">
        Design URL
      </span>
      <FaInfoCircle aria-hidden size={30} className="text-[#A3A3A2]" />
    </div>

    <input
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[13px] h-[74px] w-full border-2 border-[#929291] bg-[#272822] px-[20px] font-primary-bold text-[21px] text-[#71726E] outline-none placeholder:text-[#71726E]"
    />

    <div className="mt-[36px] flex gap-[34px] pl-[48px]">
      <button
        type="button"
        className="h-[74px] w-[170px] rounded bg-[#843A17] font-primary-bold text-[23px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[74px] w-[170px] rounded bg-[#843A17] font-primary-bold text-[23px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[92px] font-primary-bold text-[27px] leading-[33px] text-[#B0B0B0]">
      Recent Breakdowns
    </div>
  </div>
);
