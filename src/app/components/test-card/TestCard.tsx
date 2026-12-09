import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test component reproducing the "UI magician Agent" panel from the
 * attached Figma frame. Self-contained: no props, no state, no data.
 *
 * The frame's palette sits outside this app's semantic design tokens (a
 * black panel with burnt-orange actions), so the colour and type values
 * below are the design's own literals rather than token classes.
 */

type FieldBorder = "default" | "bold";

const fieldBorderStyles: Record<FieldBorder, string> = {
  default: "border border-[#a5adad]",
  bold: "border-2 border-[#929291]",
};

const actions = ["Awesome", "Prepare"] as const;

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  border: FieldBorder;
}

const Field = ({ id, label, placeholder, border }: FieldProps) => (
  <div>
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        {label}
      </label>
      <FiInfo size={15} className="text-[#a4a4a3]" aria-hidden />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-3 h-9 w-full bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#b0b0b0] placeholder:text-[#737470]",
        fieldBorderStyles[border]
      )}
    />
  </div>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-black p-5 text-left"
  >
    <div className="flex items-start justify-between gap-2">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings size={16} className="shrink-0 text-[#b5b5b5]" aria-hidden />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp size={12} className="shrink-0 text-[#8b9291]" aria-hidden />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl…
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp size={12} className="shrink-0 text-[#b2b2b1]" aria-hidden />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] space-y-3">
      <Field
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        border="default"
      />
      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        border="bold"
      />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      {actions.map((action) => (
        <button
          key={action}
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          {action}
        </button>
      ))}
    </div>

    <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
