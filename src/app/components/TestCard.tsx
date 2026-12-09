import { cx } from "classix";

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 py-5 font-primary text-[13.5px] leading-[16.34px] text-[#B5B5B5]"
    >
      {/* Panel header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold">UI magician Agent</span>
        <img
          src="/images/test-card/settings.png"
          alt=""
          aria-hidden="true"
          className="h-4 w-[14px]"
        />
      </div>

      {/* Collapsed "from entire frame" row */}
      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <img
          src="/images/test-card/chevron-collapsed.png"
          alt=""
          aria-hidden="true"
          className="h-[5px] w-2"
        />
        <span className="text-[11.5px] leading-[13.92px] text-[#8B9291]">
          From entire frame to a single…
        </span>
      </div>

      {/* Section header */}
      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <img
          src="/images/test-card/chevron-section.png"
          alt=""
          aria-hidden="true"
          className="h-2 w-3"
        />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7">
        <Field
          label="Personal Access Token"
          labelClassName="text-[#A4A4A3]"
          iconSrc="/images/test-card/info-token.png"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          placeholderClassName="text-[11.5px] leading-[13.92px] text-[#737470]"
          fieldClassName="h-9 border border-[#A5ADAD] px-[19px]"
        />
      </div>

      <div className="mt-3">
        <Field
          label="Design URL"
          labelClassName="text-[#A3A3A2]"
          iconSrc="/images/test-card/info-url.png"
          placeholder="https://www.figma.com/file/:"
          placeholderClassName="text-[10.5px] leading-[12.71px] text-[#71726E]"
          fieldClassName="h-[37px] border-2 border-[#929291] px-5"
        />
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex justify-center gap-[17px]">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

const Field = ({
  label,
  labelClassName,
  iconSrc,
  placeholder,
  placeholderClassName,
  fieldClassName,
}: FieldProps): JSX.Element => (
  <div>
    <div className="flex items-center gap-[25px]">
      <span className={cx("text-[11.5px] leading-[13.92px]", labelClassName)}>
        {label}
      </span>
      <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        className="h-[15px] w-[15px]"
      />
    </div>
    <div className={cx("mt-3 flex items-center bg-[#272822]", fieldClassName)}>
      <span className={placeholderClassName}>{placeholder}</span>
    </div>
  </div>
);

interface FieldProps {
  label: string;
  labelClassName: string;
  iconSrc: string;
  placeholder: string;
  placeholderClassName: string;
  fieldClassName: string;
}
