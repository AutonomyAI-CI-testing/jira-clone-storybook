import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

export const TestCard = (): JSX.Element => {
  return (
    <div id="testElem" className="w-[254px] bg-[#1C1D17] font-primary-bold">
      <div className="h-[9px] w-full bg-white/5" aria-hidden="true" />

      <div className="px-5 pb-[62px] pt-[11px]">
        <div className="flex items-start justify-between">
          <span className="text-[13.5px] text-[#B5B5B5]">UI magician Agent</span>
          <IoSettingsOutline
            size={16}
            className="shrink-0 text-[#B5B5B5]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-[18px] flex items-center gap-2">
          <IoChevronUp
            size={10}
            className="shrink-0 text-[#8B9291]"
            aria-hidden="true"
          />
          <span className="min-w-0 truncate text-[11.5px] text-[#8B9291]">
            From entire frame to a singl...
          </span>
        </div>

        <div className="mt-[77px] flex items-center gap-1.5">
          <IoChevronUp
            size={13}
            className="shrink-0 text-[#B2B2B1]"
            aria-hidden="true"
          />
          <span className="text-[13.5px] text-[#B2B2B1]">Add New Design</span>
        </div>

        {FIELDS.map((field) => (
          <div key={field.label} className={field.groupClassName}>
            <div className="flex items-center gap-5">
              <span className={cx("text-[11.5px]", field.labelClassName)}>
                {field.label}
              </span>
              <IoInformationCircleOutline
                size={15}
                className={cx("shrink-0", field.labelClassName)}
                aria-hidden="true"
              />
            </div>
            <div
              className={cx(
                "mt-3 flex w-full items-center bg-[#272822] px-[18px]",
                field.boxClassName
              )}
            >
              <span className={cx("truncate", field.placeholderClassName)}>
                {field.placeholder}
              </span>
            </div>
          </div>
        ))}

        <div className="mt-[22px] flex gap-[17px] pl-6">
          {BUTTON_LABELS.map((label) => (
            <button
              key={label}
              type="button"
              className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-[46px] text-[13.5px] text-[#B0B0B0]">
          Recent Breakdowns
        </div>
      </div>
    </div>
  );
};

interface Field {
  label: string;
  labelClassName: string;
  placeholder: string;
  placeholderClassName: string;
  boxClassName: string;
  groupClassName: string;
}

const FIELDS: Field[] = [
  {
    label: "Personal Access Token",
    labelClassName: "text-[#A4A4A3]",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    placeholderClassName: "text-[11.5px] text-[#737470]",
    boxClassName: "h-[36px] border border-[#A5ADAD]",
    groupClassName: "mt-[28px]",
  },
  {
    label: "Design URL",
    labelClassName: "text-[#A3A3A2]",
    placeholder: "https://www.figma.com/file/:",
    placeholderClassName: "text-[10.5px] text-[#71726E]",
    boxClassName: "h-[37px] border-2 border-[#929291]",
    groupClassName: "mt-[11px]",
  },
];

const BUTTON_LABELS: string[] = ["Awesome", "Prepare"];
