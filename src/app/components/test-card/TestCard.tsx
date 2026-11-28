import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

const Field = ({
  label,
  labelClassName,
  infoClassName,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div>
    <div className="flex items-center gap-5">
      <span className={cx("text-[11.5px] leading-[13.92px]", labelClassName)}>
        {label}
      </span>
      <IoInformationCircleOutline
        size={15}
        className={cx("shrink-0", infoClassName)}
      />
    </div>
    <input
      type="text"
      readOnly
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-3 w-[211px] bg-[#272822] pl-[19px] text-[#b5b5b5] outline-none",
        inputClassName
      )}
    />
  </div>
);

interface FieldProps {
  label: string;
  labelClassName: string;
  infoClassName: string;
  placeholder: string;
  inputClassName: string;
}

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1b1b1b] px-5 pt-5 pb-[62px] font-primary-bold"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <IoSettingsOutline size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <IoChevronUp size={8} className="text-[#8b9291]" />
      <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <IoChevronUp size={12} className="text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7">
      <Field
        label="Personal Access Token"
        labelClassName="text-[#a4a4a3]"
        infoClassName="text-[#a4a4a3]"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-[36px] border border-[#a5adad] text-[11.5px] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <Field
        label="Design URL"
        labelClassName="text-[#a3a3a2]"
        infoClassName="text-[#a3a3a2]"
        placeholder="https://www.figma.com/file/:"
        inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[23px] flex gap-[17px] pl-1">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
