import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * One-off reproduction of the "Add New Design" Figma frame, kept
 * self-contained on purpose: it takes no props and is not wired into the
 * app. The frame's colours have no semantic-token equivalent, so they are
 * written as literal values rather than extending the theme.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] p-[20px]"
  >
    <div className="flex items-start justify-between">
      <h1 className="font-primary-bold text-xs text-[#B5B5B5]">
        UI magician Agent
      </h1>
      <HiOutlineCog aria-hidden className="text-[#B5B5B5]" size={16} />
    </div>

    <div className="mt-[21px] flex items-center gap-2">
      <HiChevronUp aria-hidden className="text-[#8B9291]" size={10} />
      <span className="font-primary text-2xs text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[74px] flex items-center gap-2">
      <HiChevronUp aria-hidden className="text-[#B2B2B1]" size={12} />
      <h2 className="font-primary-bold text-xs text-[#B2B2B1]">
        Add New Design
      </h2>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className="font-primary text-2xs text-[#A4A4A3]"
      >
        Personal Access Token
      </label>
      <HiOutlineInformationCircle
        aria-hidden
        className="text-[#A4A4A3]"
        size={15}
      />
    </div>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-3 font-primary text-2xs text-[#A4A4A3] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="test-card-url"
        className="font-primary text-2xs text-[#A3A3A2]"
      >
        Design URL
      </label>
      <HiOutlineInformationCircle
        aria-hidden
        className="text-[#A3A3A2]"
        size={15}
      />
    </div>
    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 font-primary text-2xs text-[#A3A3A2] placeholder:text-[#71726E]"
    />

    <div className="ml-[4px] mt-[22px] flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary text-2xs text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary text-2xs text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] font-primary-bold text-xs text-[#B0B0B0]">
      Recent Breakdowns
    </h3>
  </div>
);
