import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

interface Field {
  id: string;
  label: string;
  placeholder: string;
  labelClassName: string;
  inputClassName: string;
  placeholderClassName: string;
}

const FIELDS: Field[] = [
  {
    id: "personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    labelClassName: "text-[#A4A4A3]",
    inputClassName: "h-[36px] border border-[#A5ADAD]",
    placeholderClassName:
      "placeholder:text-[11.5px] placeholder:text-[#737470]",
  },
  {
    id: "design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
    labelClassName: "text-[#A3A3A2]",
    inputClassName: "h-[37px] border-2 border-[#929291]",
    placeholderClassName:
      "placeholder:text-[10.5px] placeholder:text-[#71726E]",
  },
];

const BUTTON_LABELS = ["Awesome", "Prepare"];

/**
 * A static, self-contained replica of the "UI magician Agent" panel from the
 * attached Figma frame. It takes no props, holds no state and is wired to
 * nothing else in the app.
 *
 * Colours and type sizes are the design's own values, written as Tailwind
 * arbitrary values on purpose: this panel is a standalone dark surface whose
 * palette has no equivalent among the app's semantic tokens.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-5 py-5 font-primary text-[13.5px] leading-[16.34px] text-[#B5B5B5]"
    >
      <div className="flex items-start justify-between">
        <h1 className="font-primary-bold">UI magician Agent</h1>
        <button type="button" aria-label="Settings" className="text-[#B5B5B5]">
          <FaCog size={16} aria-hidden />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px] text-[11.5px] leading-[13.92px] text-[#8B9291]">
        <FaChevronUp size={8} aria-hidden />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <FaChevronUp size={12} aria-hidden />
        <h2 className="font-primary-bold text-[#B2B2B1]">Add New Design</h2>
      </div>

      <div className="mt-[28px] flex flex-col gap-[11px]">
        {FIELDS.map((field) => (
          <div key={field.id} className="flex flex-col gap-[10px]">
            <label
              htmlFor={field.id}
              className={`flex items-center gap-[8px] pl-[2px] text-[11.5px] leading-[13.92px] ${field.labelClassName}`}
            >
              {field.label}
              <FaInfoCircle size={15} aria-hidden />
            </label>
            <input
              id={field.id}
              type="text"
              placeholder={field.placeholder}
              className={`w-[211px] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#B0B0B0] outline-none ${field.inputClassName} ${field.placeholderClassName}`}
            />
          </div>
        ))}
      </div>

      <div className="mt-[23px] flex gap-[17px] pl-[24px]">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] p-[10px] text-[11.5px] leading-[13.92px] text-[#8C8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="mt-[46px] font-primary-bold text-[#B0B0B0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

export default TestCard;
