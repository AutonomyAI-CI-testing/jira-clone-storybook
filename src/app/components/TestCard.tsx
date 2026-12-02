import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const buttonClass =
  "h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078] hover:brightness-110 active:brightness-90";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary-bold text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px]">UI magician Agent</span>
      <FiSettings size={16} className="text-[#a4a4a3]" aria-hidden="true" />
    </div>

    <div className="mt-[18px] flex items-center gap-1 text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <span className="flex h-4 w-4 items-center justify-center">
        <FiChevronUp size={16} aria-hidden="true" />
      </span>
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="ml-1.5 mt-[77px] flex items-center gap-1 text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <span className="flex h-5 w-5 items-center justify-center">
        <FiChevronUp size={20} aria-hidden="true" />
      </span>
      <span>Add New Design</span>
    </div>

    <FieldLabel className="mt-[28px]" label="Personal Access Token" />

    <div className="mt-3 flex h-9 w-full items-center border-2 border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470]">
      figd_xxxxxxxxxxxxxxxxxx
    </div>

    <FieldLabel className="mt-[11px]" label="Design URL" />

    <div className="mt-[11px] flex h-[37px] w-full items-center border-4 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[12.71px] text-[#71726e]">
      https://www.figma.com/file/:
    </div>

    <div className="mt-[23px] flex justify-end gap-4">
      <button type="button" className={buttonClass}>
        Awesome
      </button>
      <button type="button" className={buttonClass}>
        Prepare
      </button>
    </div>

    <div className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

const FieldLabel = ({ label, className }: FieldLabelProps): JSX.Element => (
  <div
    className={cx(
      "flex items-center gap-3 text-[11.5px] leading-[13.92px] text-[#a4a4a3]",
      className
    )}
  >
    <span>{label}</span>
    <FiInfo size={15} className="text-[#b5b5b5]" aria-hidden="true" />
  </div>
);

interface FieldLabelProps {
  label: string;
  className?: string;
}
