import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Smoke-test fixture: it takes no props and holds no state, so the panel is
 * plain presentational markup — the fields and buttons are not real controls
 * and do nothing. Spacing, colour and type approximate the frame's measured
 * values (see task/PLAN.md); pixel fidelity is deliberately not a goal.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pt-5 pb-16"
  >
    <div className="flex items-start justify-between gap-4">
      <p className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </p>
      <FiSettings aria-hidden="true" size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2.5">
      <FiChevronUp aria-hidden="true" size={12} className="text-[#8b9291]" />
      <p className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl…
      </p>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <FiChevronUp aria-hidden="true" size={14} className="text-[#b2b2b1]" />
      <p className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </p>
    </div>

    <div className="mt-7 flex items-center gap-5">
      <p className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </p>
      <FiInfo aria-hidden="true" size={15} className="text-[#a4a4a3]" />
    </div>

    <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
      <p className="font-primary text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </p>
    </div>

    <div className="mt-3 flex items-center gap-5">
      <p className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </p>
      <FiInfo aria-hidden="true" size={15} className="text-[#a3a3a2]" />
    </div>

    <div className="mt-3 flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] pl-5">
      <p className="font-primary text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </p>
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17]">
        <p className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]">
          Awesome
        </p>
      </div>
      <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17]">
        <p className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]">
          Prepare
        </p>
      </div>
    </div>

    <p className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);
