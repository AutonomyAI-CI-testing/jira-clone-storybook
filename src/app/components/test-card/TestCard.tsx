import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Smoke test only: no props, no state, no handlers. Layout is flow-based with
 * hard-coded offsets so it reads the same as the frame's absolute positions.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-black px-5 pt-5 text-[11.5px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px]">UI magician Agent</span>
      <FaCog aria-hidden="true" size={14} />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8b9291]">
      <FaChevronUp aria-hidden="true" size={8} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[13.5px] text-[#b2b2b1]">
      <FaChevronUp aria-hidden="true" size={12} />
      <span>Add New Design</span>
    </div>

    <div className="mt-[28px] flex flex-col gap-[11px]">
      <Field label="Personal Access Token" placeholder="figd_xxxxxxxxxxxxxxxxxx" />
      <Field label="Design URL" placeholder="https://www.figma.com/file/:" boldStroke />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-[24px]">
      <button
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[#8c8078]"
        type="button"
      >
        Awesome
      </button>
      <button
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[#8c8078]"
        type="button"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[47px] text-[13.5px] text-[#b0b0b0]">Recent Breakdowns</span>
  </div>
);

interface FieldProps {
  label: string;
  placeholder: string;
  /** The frame draws the second field with a heavier 2px stroke. */
  boldStroke?: boolean;
}

const Field = ({ label, placeholder, boldStroke = false }: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-[12px]">
    <div className="flex items-center gap-2 text-[#a4a4a3]">
      <span>{label}</span>
      <FaInfoCircle aria-hidden="true" size={15} />
    </div>
    <input
      aria-label={label}
      className={`h-9 w-full bg-[#272822] px-[19px] text-[#737470] placeholder:text-[#737470] ${
        boldStroke ? "border-2 border-[#929291]" : "border border-[#a5adad]"
      }`}
      placeholder={placeholder}
      readOnly
      type="text"
    />
  </div>
);
