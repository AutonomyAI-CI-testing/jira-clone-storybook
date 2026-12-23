import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

// Literal colours are used deliberately here: the frame is an external dark tool
// panel whose palette has no counterpart in this repo's semantic tokens (the
// nearest declared tokens are visibly different shades), and this component is a
// throwaway smoke test rather than part of the product's design system.
const PANEL = "bg-black";
const TEXT_PRIMARY = "text-[#b5b5b5]";
const TEXT_HEADING = "text-[#b2b2b1]";
const TEXT_FOOTER = "text-[#b0b0b0]";
const TEXT_LABEL = "text-[#a4a4a3]";
const TEXT_MUTED = "text-[#8b9291]";
const TEXT_BUTTON = "text-[#8c8078]";
const FIELD_SURFACE = "bg-[#272822]";
const BUTTON_SURFACE = "bg-[#843a17]";

interface Field {
  id: string;
  label: string;
  placeholder: string;
  /** Placeholder size/colour plus the frame's per-field border treatment. */
  className: string;
  /** Vertical gap above this field, matching the frame's uneven rhythm. */
  marginClassName: string;
}

const FIELDS: Field[] = [
  {
    id: "personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    className:
      "border border-[#a5adad] placeholder:text-[11.5px] placeholder:text-[#737470]",
    marginClassName: "mt-7",
  },
  {
    id: "design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
    className:
      "border-2 border-[#929291] placeholder:text-[10.5px] placeholder:text-[#71726e]",
    marginClassName: "mt-3",
  },
];

const BUTTON_LABELS = ["Awesome", "Prepare"];

const TestField = ({
  id,
  label,
  placeholder,
  className,
  marginClassName,
}: Field) => (
  <div className={marginClassName}>
    <label
      htmlFor={id}
      className={cx("flex items-center gap-1 text-[11.5px]", TEXT_LABEL)}
    >
      {label}
      <FaInfoCircle size={15} className="text-[#c7c7c7]" aria-hidden />
    </label>
    <input
      id={id}
      readOnly
      placeholder={placeholder}
      className={cx(
        "mt-3 h-9 w-full pl-4 text-[11.5px] outline-none",
        FIELD_SURFACE,
        TEXT_LABEL,
        className
      )}
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "w-[254px] px-5 pb-16 pt-5 font-primary-bold leading-[16px]",
      PANEL,
      TEXT_PRIMARY
    )}
  >
    <div className="flex items-center justify-between text-[13.5px]">
      <span>UI magician Agent</span>
      <FaCog size={14} aria-hidden />
    </div>

    <div
      className={cx("mt-4 flex items-center gap-2 text-[11.5px]", TEXT_MUTED)}
    >
      <FaChevronUp size={8} aria-hidden />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div
      className={cx(
        "mt-16 flex items-center gap-2 text-[13.5px]",
        TEXT_HEADING
      )}
    >
      <FaChevronUp size={12} aria-hidden />
      <span>Add New Design</span>
    </div>

    {FIELDS.map((field) => (
      <TestField key={field.id} {...field} />
    ))}

    <div className="mt-5 flex gap-[17px] pl-1">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className={cx(
            "h-[37px] w-[85px] rounded text-[11.5px]",
            BUTTON_SURFACE,
            TEXT_BUTTON
          )}
        >
          {label}
        </button>
      ))}
    </div>

    <div className={cx("mt-12 text-[13.5px]", TEXT_FOOTER)}>
      Recent Breakdowns
    </div>
  </div>
);
