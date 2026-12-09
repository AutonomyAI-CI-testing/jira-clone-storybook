import cx from "classix";

import chevronLarge from "./test-card-assets/chevron-large.png";
import chevronSmall from "./test-card-assets/chevron-small.png";
import gear from "./test-card-assets/gear.png";
import info from "./test-card-assets/info.png";

/**
 * Standalone card reproducing the supplied Figma frame.
 *
 * The frame carries its own dark palette, which is not part of the app's
 * semantic colour vocabulary, so those values stay local to this component
 * as literals instead of new theme tokens.
 */

interface FieldProps {
  label: string;
  value: string;
  boxClassName: string;
  valueClassName: string;
}

const Field = ({ label, value, boxClassName, valueClassName }: FieldProps) => (
  <div>
    <div className="flex items-center gap-5">
      <span className="font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        {label}
      </span>
      <img src={info} alt="" width={15} height={15} />
    </div>
    <div className={cx("mt-3 flex h-9 items-center px-[19px]", boxClassName)}>
      <span className={cx("text-[11.5px] leading-[13.92px]", valueClassName)}>
        {value}
      </span>
    </div>
  </div>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between px-5 pt-5">
      <span className="font-primary-bold">UI magician Agent</span>
      <img src={gear} alt="Settings" width={14} height={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] px-5">
      <img src={chevronSmall} alt="" width={8} height={5} />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[9px] px-5">
      <img src={chevronLarge} alt="" width={12} height={8} />
      <span className="font-primary-bold text-[#b2b2b1]">Add New Design</span>
    </div>

    <div className="mt-[27px] px-5">
      <Field
        label="Personal Access Token"
        value="figd_xxxxxxxxxxxxxxxxxx"
        boxClassName="border border-[#A5ADAD] bg-[#272822]"
        valueClassName="text-[#737470]"
      />
      <div className="mt-3">
        <Field
          label="Design URL"
          value="https://www.figma.com/file/:"
          boxClassName="border-2 border-[#929291] bg-[#272822]"
          valueClassName="text-[10.5px] leading-[12.71px] text-[#71726e]"
        />
      </div>
    </div>

    <div className="mt-[22px] px-5">
      <div className="flex gap-[17px] pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>
    </div>

    <div className="mt-[47px] px-5 font-primary-bold text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);
