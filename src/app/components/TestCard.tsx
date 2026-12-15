import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#000000] px-5 py-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FiSettings aria-hidden="true" size={16} className="text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <FiChevronUp
          aria-hidden="true"
          size={12}
          className="shrink-0 text-[#8b9291]"
        />
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-[5px]">
        <FiChevronUp
          aria-hidden="true"
          size={14}
          className="shrink-0 text-[#b2b2b1]"
        />
        <span className="font-primary text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <Field
        id="testcard-access-token"
        label="Personal Access Token"
        value="figd_xxxxxxxxxxxxxxxxxx"
        variant="quiet"
        className="mt-[28px]"
      />
      <Field
        id="testcard-design-url"
        label="Design URL"
        value="https://www.figma.com/file/:"
        variant="strong"
        className="mt-[11px]"
      />

      <div className="mt-[22px] flex justify-center gap-[17px]">
        {["Awesome", "Prepare"].map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <span className="mt-[47px] font-primary text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

const Field = ({
  id,
  label,
  value,
  variant,
  className,
}: FieldProps): JSX.Element => {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className="font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          {label}
        </label>
        <FiInfo aria-hidden="true" size={15} className="text-[#a4a4a3]" />
      </div>
      <input
        id={id}
        readOnly
        value={value}
        className={cx(
          "mt-3 w-full bg-[#272822] px-5 font-primary text-[#737470] outline-none",
          variant === "strong"
            ? "h-[37px] border-2 border-[#929291] text-[10.5px]"
            : "h-[36px] border border-[#a5adad] text-[11.5px]"
        )}
      />
    </div>
  );
};

interface FieldProps {
  id: string;
  label: string;
  value: string;
  variant: "quiet" | "strong";
  className?: string;
}
