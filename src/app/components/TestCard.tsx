import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const FIELD_VARIANTS = {
  token: {
    label: "text-[#A4A4A3]",
    input:
      "h-9 border border-[#A5ADAD] text-2xs placeholder:text-[#737470]",
  },
  url: {
    label: "text-[#A3A3A2]",
    input:
      "h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726E]",
  },
} as const;

type FieldVariant = keyof typeof FIELD_VARIANTS;

const ACTION_BUTTON_CLASS =
  "h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] text-2xs text-[#8C8078] hover:bg-[#6E2F12] active:bg-[#5C2710]";

const Field = ({ id, label, placeholder, variant }: FieldProps) => (
  <div className="flex flex-col">
    <div className="flex items-center gap-3">
      <label
        htmlFor={id}
        className={cx("text-2xs", FIELD_VARIANTS[variant].label)}
      >
        {label}
      </label>
      <FiInfo
        size={15}
        aria-hidden="true"
        className={FIELD_VARIANTS[variant].label}
      />
    </div>
    <input
      id={id}
      type="text"
      defaultValue=""
      placeholder={placeholder}
      className={cx(
        "mt-3 w-full bg-[#272822] px-[19px] text-[#B5B5B5]",
        FIELD_VARIANTS[variant].input
      )}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  variant: FieldVariant;
}

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. It is self-contained: no props, no state, and none of its controls is
 * wired to an action yet.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs font-primary-bold text-[#B5B5B5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Settings"
        className="flex cursor-pointer items-center justify-center text-[#B5B5B5]"
      >
        <FiSettings size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8B9291]">
      <FiChevronUp size={8} aria-hidden="true" />
      <span className="text-2xs">From entire frame to a singl...</span>
    </div>

    <div className="mt-[72px] flex items-center gap-2 text-[#B2B2B1]">
      <FiChevronUp size={12} aria-hidden="true" />
      <span className="text-xs font-primary-bold">Add New Design</span>
    </div>

    <div className="mt-7">
      <Field
        id="test-card-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        variant="token"
      />
    </div>

    <div className="mt-3">
      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/"
        variant="url"
      />
    </div>

    <div className="mt-5 flex justify-center gap-4">
      <button type="button" className={ACTION_BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={ACTION_BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <span className="mt-12 text-xs font-primary-bold text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);
