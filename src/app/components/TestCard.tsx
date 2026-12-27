import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Smoke test: the attached Figma frame rebuilt as one self-contained component.
 * It takes no props, reads nothing from the app and is not wired into any route.
 *
 * Colours are the frame's own values as arbitrary Tailwind classes rather than
 * semantic tokens: the frame is a dark panel and the token contract has no token
 * near `#1C1D17` / `#272822` / `#843A17`.
 */
const FIELDS = [
  {
    id: "test-elem-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    wrapperClassName: "mt-7",
    labelClassName: "text-[11.5px] text-[#A4A4A3]",
    inputClassName:
      "border border-[#A5ADAD] placeholder:text-[11.5px] placeholder:text-[#737470]",
  },
  {
    id: "test-elem-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
    wrapperClassName: "mt-3",
    labelClassName: "text-[11.5px] text-[#A3A3A2]",
    inputClassName:
      "border-2 border-[#929291] placeholder:text-[10.5px] placeholder:text-[#71726E]",
  },
];

const BUTTON_CLASS_NAME =
  "h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]";

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1C1D17] px-5 pt-5 font-primary-bold text-[13.5px] text-[#B5B5B5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <FaCog aria-hidden="true" className="text-[14px] text-[#B5B5B5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FaChevronUp aria-hidden="true" className="text-[8px] text-[#8B9291]" />
      <span className="truncate text-[11.5px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[83px] flex items-center gap-[9px]">
      <FaChevronUp aria-hidden="true" className="text-[12px] text-[#B2B2B1]" />
      <span className="text-[13.5px] text-[#B2B2B1]">Add New Design</span>
    </div>

    {FIELDS.map((field) => (
      <div key={field.id} className={field.wrapperClassName}>
        <div className="flex items-center gap-3">
          <label htmlFor={field.id} className={field.labelClassName}>
            {field.label}
          </label>
          <FaInfoCircle
            aria-hidden="true"
            className="text-[15px] text-[#B5B5B5]"
          />
        </div>
        <input
          id={field.id}
          name={field.id}
          type="text"
          placeholder={field.placeholder}
          className={cx(
            "mt-3 h-9 w-full bg-[#272822] px-[19px] text-[11.5px]",
            field.inputClassName
          )}
        />
      </div>
    ))}

    <div className="mt-[22px] flex gap-[17px] pl-6">
      {BUTTON_LABELS.map((label) => (
        <button key={label} type="button" className={BUTTON_CLASS_NAME}>
          {label}
        </button>
      ))}
    </div>

    <span className="mt-[47px] text-[13.5px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);
