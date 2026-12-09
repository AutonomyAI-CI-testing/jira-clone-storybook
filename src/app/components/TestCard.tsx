import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * A self-contained reproduction of the "UI magician Agent" Figma frame.
 * Presentational only: no props, no state, nothing wired up. Colours are the
 * frame's own values — they have no equivalent in this app's semantic tokens.
 */

type FieldVariant = "token" | "url";

const FIELD_VARIANTS: Record<FieldVariant, { input: string; text: string }> = {
  token: {
    input: "border border-[#a5adad]",
    text: "text-[11.5px] leading-[13.92px]",
  },
  url: {
    input: "border-2 border-[#929291]",
    text: "text-[10.5px] leading-[12.71px]",
  },
};

const ACTIONS = ["Awesome", "Prepare"] as const;

interface FieldProps {
  className: string;
  id: string;
  label: string;
  placeholder: string;
  variant: FieldVariant;
}

const Field = ({ className, id, label, placeholder, variant }: FieldProps) => (
  <div className={className}>
    <div className="flex items-center gap-[25px]">
      <label
        htmlFor={id}
        className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        {label}
      </label>
      <FaInfoCircle aria-hidden size={15} className="text-[#a3a3a2]" />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-3 h-9 w-full bg-[#272822] text-[#b5b5b5] placeholder:text-[#737470]",
        FIELD_VARIANTS[variant].input,
        FIELD_VARIANTS[variant].text,
      )}
    />
  </div>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1c1d17] px-5 pt-5 pb-16 font-primary text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px]">
        UI magician Agent
      </h2>
      <FaCog aria-hidden size={14} />
    </div>

    <div className="mt-5 flex items-center gap-2.5 text-[#8b9291]">
      <FaChevronUp aria-hidden size={10} />
      <span className="text-[11.5px] leading-[13.92px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2.5 text-[#b2b2b1]">
      <FaChevronUp aria-hidden size={12} />
      <h3 className="font-primary-bold text-[13.5px] leading-[16.34px]">
        Add New Design
      </h3>
    </div>

    <Field
      className="mt-7"
      id="test-card-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      variant="token"
    />

    <Field
      className="mt-3"
      id="test-card-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      variant="url"
    />

    <div className="mt-6 flex justify-center gap-4">
      {ACTIONS.map((action) => (
        <button
          key={action}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          {action}
        </button>
      ))}
    </div>

    <p className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);
