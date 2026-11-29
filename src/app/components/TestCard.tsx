import { useId } from "react";
import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * A self-contained reproduction of a Figma frame: the dark "UI magician Agent"
 * settings card. It takes no props and holds no state, and it is deliberately
 * not wired into the app — it exists as a smoke test, so the card's colours are
 * the frame's own rather than the app's semantic tokens.
 */
export const TestCard = (): JSX.Element => {
  const fieldIdPrefix = useId();

  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1b1b1b] px-5 pt-5 pb-[62px] font-primary-bold"
    >
      <div className="flex items-start justify-between">
        <h2 className="text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Settings"
          className="shrink-0 text-[#b5b5b5]"
        >
          <FiSettings size={16} />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <FiChevronUp size={10} aria-hidden="true" className="shrink-0" />
        <span className="text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px]">
        <FiChevronUp size={14} aria-hidden="true" className="shrink-0" />
        <span className="text-[13.5px] text-[#b2b2b1]">Add New Design</span>
      </div>

      <Field
        className="mt-[28px]"
        id={`${fieldIdPrefix}-personal-access-token`}
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-[39px] border border-[#a5adad] placeholder:text-[#737470]"
      />

      <Field
        className="mt-[10px]"
        id={`${fieldIdPrefix}-design-url`}
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        inputClassName="h-[41px] border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
      />

      <div className="mt-5 ml-6 flex gap-[17px]">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <h3 className="mt-[46px] text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

const Field = ({
  id,
  label,
  placeholder,
  inputClassName,
  className,
}: FieldProps) => (
  <div className={className}>
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-[11.5px] text-[#a4a4a3]">
        {label}
      </label>
      <FiInfo
        size={15}
        role="img"
        aria-label={`About ${label}`}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-[10px] w-full bg-[#272822] px-[21px] text-[11.5px] text-[#d0d0d0]",
        inputClassName
      )}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  /** The frame draws the two fields with different heights and border weights. */
  inputClassName: string;
  className?: string;
}
