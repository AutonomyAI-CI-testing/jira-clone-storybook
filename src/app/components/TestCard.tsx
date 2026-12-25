import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Smoke-test fixture for the design-to-component path: a static reproduction of
 * the "UI magician Agent" panel in the Figma frame attached to this task.
 *
 * It is self-contained on purpose — no props, no state, no handlers, no data —
 * and no route reaches it. Its palette comes from the Figma file rather than the
 * app's semantic colour tokens, because it is a throwaway fixture outside the
 * product surface. If it ever becomes product UI, its colours move to tokens first.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary text-[13.5px] leading-[16px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="rounded-[3px] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5adad]"
      >
        <FaCog aria-hidden="true" size={14} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-[14px] text-[#8b9291]">
      <FaChevronUp aria-hidden="true" size={8} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#b2b2b1]">
      <FaChevronUp aria-hidden="true" size={10} />
      <span>Add New Design</span>
    </div>

    <div className="mt-[28px] flex flex-col gap-[11px]">
      {FIELDS.map((field) => (
        <TestField key={field.label} {...field} />
      ))}
    </div>

    <div className="ml-6 mt-[23px] flex gap-4">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded-[4px] bg-[#843A17] text-[11.5px] leading-[14px] text-[#8c8078] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5adad]"
        >
          {label}
        </button>
      ))}
    </div>

    <div className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</div>
  </div>
);

const TestField = ({
  label,
  placeholder,
  inputClassName,
  placeholderClassName,
}: TestFieldProps) => (
  <label className="flex flex-col gap-3">
    <span className="flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a4a4a3]">
      {label}
      <FaInfoCircle aria-hidden="true" size={14} className="text-[#8b9291]" />
    </span>
    <input
      type="text"
      placeholder={placeholder}
      className={cx(
        "w-[211px] bg-[#272822] px-4 text-[11.5px] text-[#b5b5b5] outline-none focus-visible:outline-2 focus-visible:outline-[#a5adad]",
        inputClassName,
        placeholderClassName
      )}
    />
  </label>
);

interface TestFieldProps {
  label: string;
  placeholder: string;
  inputClassName: string;
  placeholderClassName: string;
}

/** The frame's two fields differ in height and border weight, so each carries its own. */
const FIELDS: TestFieldProps[] = [
  {
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    inputClassName: "h-[36px] border border-[#a5adad]",
    placeholderClassName:
      "placeholder:text-[11.5px] placeholder:text-[#737470]",
  },
  {
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
    inputClassName: "h-[37px] border-2 border-[#929291]",
    placeholderClassName:
      "placeholder:text-[10.5px] placeholder:text-[#71726e]",
  },
];

const BUTTON_LABELS = ["Awesome", "Prepare"];
