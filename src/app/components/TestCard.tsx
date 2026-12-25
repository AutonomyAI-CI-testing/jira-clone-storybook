import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// Smoke-test card: a literal, self-contained drawing of a Figma frame.
// It sits outside the app's theming on purpose, so its colours are the frame's
// own values rather than the semantic --color-* tokens.
const buttonClass =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.9px] text-[#8c8078]";

const Field = ({
  label,
  placeholder,
  emphasized = false,
}: FieldProps): JSX.Element => {
  return (
    <>
      <div className="flex items-center gap-[8px]">
        <span className="text-[11.5px] leading-[13.9px] text-[#a4a4a3]">
          {label}
        </span>
        <FiInfo size={15} className="shrink-0 text-[#a4a4a3]" aria-hidden />
      </div>
      <input
        readOnly
        aria-label={label}
        placeholder={placeholder}
        className={cx(
          "mt-[10px] w-full bg-[#272822] px-5",
          emphasized
            ? "h-[41px] border-2 border-[#919291] text-[10.5px] leading-[12.7px] text-[#71726e] placeholder:text-[#71726e]"
            : "h-[39px] border border-[#a4a8a8] text-[11.5px] leading-[13.9px] text-[#737470] placeholder:text-[#737470]"
        )}
      />
    </>
  );
};

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1b1c16] px-5 py-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16.3px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FiSettings
          size={16}
          className="mt-[1px] shrink-0 text-[#b5b5b5]"
          aria-hidden
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <FiChevronUp size={12} className="shrink-0 text-[#8b9291]" aria-hidden />
        <span className="truncate text-[11.5px] leading-[13.9px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[9px]">
        <FiChevronUp size={14} className="shrink-0 text-[#b2b2b1]" aria-hidden />
        <span className="text-[13.5px] leading-[16.3px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px]">
        <Field
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
      </div>

      <div className="mt-[10px]">
        <Field
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          emphasized
        />
      </div>

      <div className="mt-[21px] flex gap-[17px] pl-[24px]">
        <button type="button" className={buttonClass}>
          Awesome
        </button>
        <button type="button" className={buttonClass}>
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] text-[13.5px] leading-[16.3px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

interface FieldProps {
  label: string;
  placeholder: string;
  emphasized?: boolean;
}
