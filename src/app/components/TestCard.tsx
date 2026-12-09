import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  /** Draws the heavier border the reference frame uses on the focused field. */
  emphasized?: boolean;
}

function Field({ id, label, placeholder, emphasized = false }: FieldProps) {
  return (
    <div className="flex flex-col gap-[10px]">
      <div className="flex items-center gap-2">
        <label htmlFor={id} className="text-2xs text-[#a4a4a3]">
          {label}
        </label>
        <FiInfo aria-hidden className="shrink-0" size={15} />
      </div>
      <input
        id={id}
        name={id}
        type="text"
        placeholder={placeholder}
        className={cx(
          "w-full bg-[#272822] px-2 py-[11px] text-2xs text-[#737470] placeholder:text-[#737470] focus-visible:outline-none",
          emphasized ? "border-2 border-[#929291]" : "border border-[#a5adad]",
        )}
      />
    </div>
  );
}

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. Self-contained: no props, no state and no behaviour — it exists to
 * exercise the build-and-preview loop, not to be wired into the app.
 *
 * Its palette is the reference frame's own dark set, written as arbitrary
 * Tailwind values because the app's semantic tokens carry no counterpart for it.
 */
export default function TestCard() {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-2xs text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xs">UI magician Agent</h2>
        <button
          type="button"
          aria-label="Open agent settings"
          className="shrink-0 text-[#b5b5b5]"
        >
          <FiSettings aria-hidden size={16} />
        </button>
      </div>

      <button
        type="button"
        className="mt-[18px] flex items-center gap-2 text-left text-[#8b9291]"
      >
        <FiChevronUp aria-hidden className="shrink-0" size={10} />
        <span>From entire frame to a singl...</span>
      </button>

      <button
        type="button"
        className="mt-[62px] flex items-center gap-2 text-left text-xs text-[#b2b2b1]"
      >
        <FiChevronUp aria-hidden className="shrink-0" size={12} />
        <span>Add New Design</span>
      </button>

      <div className="mt-[43px] flex flex-col gap-[10px]">
        <Field
          id="test-card-access-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
        <Field
          id="test-card-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          emphasized
        />
      </div>

      <div className="mt-[18px] flex items-center justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h3 className="mt-[46px] text-xs text-[#b0b0b0]">Recent Breakdowns</h3>
    </div>
  );
}
