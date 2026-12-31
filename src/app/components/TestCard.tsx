import { BsGear } from "react-icons/bs";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { RiArrowUpSLine } from "react-icons/ri";

const ICON_BUTTON_CLASS =
  "flex h-4 w-4 cursor-pointer items-center justify-center rounded text-[#b5b5b5] hover:bg-[#272822] active:bg-[#33352d]";

const INPUT_CLASS =
  "mt-2 h-9 w-full rounded-none bg-[#272822] px-3 font-primary text-2xs text-[#71726e] placeholder:text-[#71726e]";

const SUBMIT_BUTTON_CLASS =
  "flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843a17] font-primary text-2xs text-[#8c8078] hover:bg-[#9a4520] active:bg-[#6f3113]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col border-t-[9px] border-t-black bg-[#1C1D17] px-5 pb-5 pt-5"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-primary-bold text-sm leading-4 text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Agent settings"
          className={ICON_BUTTON_CLASS}
        >
          <BsGear aria-hidden className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <RiArrowUpSLine
          aria-hidden
          className="h-3 w-3 shrink-0 text-[#8b9291]"
        />
        <span className="font-primary-light text-2xs text-[#8b9291]">
          From entire frame to a single component
        </span>
      </div>

      <div className="mt-14 flex items-center gap-2">
        <RiArrowUpSLine
          aria-hidden
          className="h-3 w-3 shrink-0 text-[#b2b2b1]"
        />
        <h3 className="font-primary-bold text-sm leading-4 text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="testcard-access-token"
            className="font-primary text-2xs text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <HiOutlineInformationCircle
            aria-hidden
            className="h-4 w-4 shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          id="testcard-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className={`${INPUT_CLASS} border border-[#a5adad]`}
        />
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="testcard-design-url"
            className="font-primary text-2xs text-[#a3a3a2]"
          >
            Design URL
          </label>
          <HiOutlineInformationCircle
            aria-hidden
            className="h-4 w-4 shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          id="testcard-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className={`${INPUT_CLASS} border-2 border-[#929291]`}
        />
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <button type="button" className={SUBMIT_BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={SUBMIT_BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      <h3 className="mt-12 font-primary-bold text-sm leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};
