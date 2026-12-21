import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

// Static, self-contained rendering of the "UI magician Agent" Figma frame.
// The frame's palette is a one-off dark mock, so its values are written as
// arbitrary utilities rather than semantic tokens (the app's token set has no
// equivalent, and the default light theme would invert the card).
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pb-[60px] pt-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FaCog size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FaChevronUp size={8} className="shrink-0 text-[#8b9291]" />
      <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <FaChevronUp size={12} className="shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[30px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FaInfoCircle size={15} className="text-[#a4a4a3]" />
    </div>
    <div className="mt-[10px] flex h-[36px] items-center border border-[#a5adad] bg-[#272822] px-[19px]">
      <span className="text-[11.5px] leading-[14px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[14px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[14px] text-[#a3a3a2]">
        Design URL
      </span>
      <FaInfoCircle size={15} className="text-[#a3a3a2]" />
    </div>
    <div className="mt-[10px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
      <span className="text-[10.5px] leading-[13px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex gap-4 pl-6">
      {["Awesome", "Prepare"].map((label) => (
        <div
          key={label}
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          {label}
        </div>
      ))}
    </div>

    <span className="mt-[48px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
