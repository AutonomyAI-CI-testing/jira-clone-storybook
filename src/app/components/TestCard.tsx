import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test card: a static reproduction of the attached Figma frame.
 * No props, no state, no data — every value is read from the frame.
 * Colours are the frame's own, because the design system has no token for a
 * near-black panel or its rust-coloured buttons (nearest token is a visibly
 * different shade in every case).
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1c1a] px-5 pt-5 pb-8 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] text-[#b5b5b5]">UI magician Agent</span>
        <FiSettings size={16} className="text-[#b5b5b5]" aria-hidden />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp size={12} className="text-[#8b9291]" aria-hidden />
        <span className="text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-1.5">
        <FiChevronUp size={14} className="text-[#b2b2b1]" aria-hidden />
        <span className="text-[13.5px] text-[#b2b2b1]">Add New Design</span>
      </div>

      <div className="mt-7 flex flex-col gap-3">
        <Field
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
        <Field
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          strongBorder
        />
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <button
          type="button"
          className="h-9 w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-9 w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <p className="mt-12 text-[13.5px] text-[#b0b0b0]">Recent Breakdowns</p>
    </div>
  );
};

const Field = ({
  label,
  placeholder,
  strongBorder = false,
}: FieldProps): JSX.Element => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-6">
        <span className="text-[11.5px] text-[#a4a4a3]">{label}</span>
        <FiInfo size={15} className="text-[#a4a4a3]" aria-hidden />
      </div>
      <input
        type="text"
        aria-label={label}
        placeholder={placeholder}
        className={cx(
          "h-9 w-full rounded-none bg-[#272822] px-3 text-[11.5px] text-[#71726e] placeholder:text-[#71726e]",
          strongBorder
            ? "border-2 border-[#929291]"
            : "border border-[#a5adad]"
        )}
      />
    </div>
  );
};

interface FieldProps {
  label: string;
  placeholder: string;
  /** The frame draws the second field with a heavier border than the first. */
  strongBorder?: boolean;
}
