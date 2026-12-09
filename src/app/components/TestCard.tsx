import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";
import cx from "classix";

/**
 * Smoke-test component: a static reproduction of the "UI magician Agent" panel.
 * Self-contained by design — no props, no state, no data. The palette is written
 * as literal values because the frame's black/brown set has no equivalent in the
 * repo's semantic tokens and the panel must stay dark under every theme.
 */

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black p-5 font-primary text-2xs text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs font-primary-bold text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FaCog aria-hidden className="text-[#b5b5b5]" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FaChevronUp aria-hidden className="shrink-0 text-[#8b9291]" size={8} />
      <span className="truncate text-2xs font-primary-bold text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FaChevronUp aria-hidden className="shrink-0 text-[#b2b2b1]" size={12} />
      <span className="text-xs font-primary-bold text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex flex-col">
      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        borderWidth={1}
      />
    </div>

    <div className="mt-3 flex flex-col">
      <Field
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        borderWidth={2}
      />
    </div>

    <div className="mt-[23px] flex justify-end gap-[17px]">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-9 w-[85px] rounded bg-[#843a17] text-2xs font-primary-bold text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <span className="mt-[46px] text-xs font-primary-bold text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({
  label,
  placeholder,
  borderWidth,
}: FieldProps): JSX.Element => (
  <>
    <span className="flex items-center gap-3">
      <span className="text-2xs font-primary-bold text-[#a4a4a3]">{label}</span>
      <FaInfoCircle aria-hidden className="text-[#a4a4a3]" size={15} />
    </span>
    <input
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-3 h-9 w-[211px] bg-[#272822] px-[19px] text-2xs font-primary-bold text-[#737470] placeholder:text-[#737470]",
        borderWidth === 2 ? "border-2 border-[#929291]" : "border border-[#a5adad]"
      )}
    />
  </>
);

interface FieldProps {
  label: string;
  placeholder: string;
  borderWidth: 1 | 2;
}
