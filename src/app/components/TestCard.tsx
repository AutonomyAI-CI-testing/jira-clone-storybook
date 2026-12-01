import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

interface Field {
  label: string;
  labelClassName: string;
  iconClassName: string;
  placeholder: string;
  inputClassName: string;
  placeholderClassName: string;
}

const FIELDS: Field[] = [
  {
    label: "Personal Access Token",
    labelClassName: "text-[11.5px] leading-[13.92px] text-[#a4a4a3]",
    iconClassName: "text-[#a4a4a3]",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    inputClassName: "h-9 border border-[#a5adad] px-[19px]",
    placeholderClassName:
      "text-[11.5px] leading-[13.92px] placeholder:text-[#737470]",
  },
  {
    label: "Design URL",
    labelClassName: "text-[11.5px] leading-[13.92px] text-[#a3a3a2]",
    iconClassName: "text-[#a3a3a2]",
    placeholder: "https://www.figma.com/file/:",
    inputClassName: "h-[37px] border-2 border-[#929291] px-5",
    placeholderClassName:
      "text-[10.5px] leading-[12.71px] placeholder:text-[#71726e]",
  },
];

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-['Inter',sans-serif]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <HiOutlineCog aria-hidden className="h-4 w-3.5 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <HiChevronUp aria-hidden className="h-2 w-2 text-[#8b9291]" />
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[9px] pl-[6px]">
      <HiChevronUp aria-hidden className="h-[9px] w-3 text-[#b2b2b1]" />
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {FIELDS.map((field, index) => (
      <div
        key={field.label}
        className={index === 0 ? "mt-[28px]" : "mt-[13px]"}
      >
        <div className="flex items-center gap-4">
          <span className={`font-semibold ${field.labelClassName}`}>
            {field.label}
          </span>
          <HiOutlineInformationCircle
            aria-hidden
            className={`h-[15px] w-[15px] ${field.iconClassName}`}
          />
        </div>
        <input
          readOnly
          tabIndex={-1}
          aria-label={field.label}
          placeholder={field.placeholder}
          className={`mt-[10px] w-[211px] bg-[#272822] font-semibold text-[#737470] outline-none ${field.inputClassName} ${field.placeholderClassName}`}
        />
      </div>
    ))}

    <div className="mt-[22px] flex justify-center gap-[17px]">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <span className="mt-[46px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);
