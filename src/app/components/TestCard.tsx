import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

const FIELD_TEXT = "text-[11.5px] font-semibold leading-[13.92px]";
const FIELD_LABEL = `flex items-center gap-[10px] ${FIELD_TEXT}`;

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-black px-5 pb-[62px] pt-5 font-['Inter',sans-serif] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] font-semibold leading-[16.34px]">
        UI magician Agent
      </span>
      <FaCog size={14} aria-hidden />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
      <FaChevronUp size={9} aria-hidden />
      <span className={`truncate ${FIELD_TEXT}`}>
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[9px] text-[#b2b2b1]">
      <FaChevronUp size={11} aria-hidden />
      <span className="text-[13.5px] font-semibold leading-[16.34px]">
        Add New Design
      </span>
    </div>

    <div className={`mt-7 w-[211px] text-[#a4a4a3] ${FIELD_LABEL}`}>
      <span>Personal Access Token</span>
      <FaInfoCircle size={14} aria-hidden />
    </div>
    <div
      className={`mt-3 flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] px-[19px] text-[#737470] ${FIELD_TEXT}`}
    >
      figd_xxxxxxxxxxxxxxxxxx
    </div>

    <div className={`mt-[11px] w-[211px] text-[#a3a3a2] ${FIELD_LABEL}`}>
      <span>Design URL</span>
      <FaInfoCircle size={14} aria-hidden />
    </div>
    <div
      className={`mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] text-[#71726e] ${FIELD_TEXT}`}
    >
      https://www.figma.com/file/:
    </div>

    <div className="mt-[22px] flex gap-[17px]">
      <button
        type="button"
        className={`h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078] ${FIELD_TEXT}`}
      >
        Awesome
      </button>
      <button
        type="button"
        className={`h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078] ${FIELD_TEXT}`}
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-[47px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
