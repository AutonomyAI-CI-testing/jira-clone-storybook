import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const TOKEN_FIELD_ID = "test-card-personal-access-token";
const URL_FIELD_ID = "test-card-design-url";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. It takes no props and nothing on it is wired up: every control is
 * markup only, so the card exists to show the design on screen, not to be used.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] overflow-hidden bg-black p-5"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button type="button" aria-label="Settings" className="text-[#b5b5b5]">
        <FiSettings size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp size={12} className="text-[#8b9291]" aria-hidden="true" />
      <span className="min-w-0 truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <h3 className="mt-[75px] flex items-center gap-2 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <FiChevronUp size={12} aria-hidden="true" />
      Add New Design
    </h3>

    <Field
      id={TOKEN_FIELD_ID}
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[28px]"
      inputClassName="h-[39px] border border-[#a5adad] text-[11.5px] text-[#737470] placeholder:text-[11.5px] placeholder:text-[#737470]"
    />

    <Field
      id={URL_FIELD_ID}
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[10px]"
      inputClassName="h-[41px] border-2 border-[#929291] text-[10.5px] text-[#71726e] placeholder:text-[10.5px] placeholder:text-[#71726e]"
    />

    <div className="mt-[21px] flex gap-[17px] pl-6">
      {["Awesome", "Prepare"].map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

const Field = ({
  id,
  label,
  placeholder,
  className,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-3">
      <label
        htmlFor={id}
        className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        {label}
      </label>
      <FiInfo size={15} className="text-[#a4a4a3]" aria-hidden="true" />
    </div>
    <input
      id={id}
      readOnly
      placeholder={placeholder}
      className={cx(
        "mt-[10px] w-full bg-[#272822] px-[18px] font-primary-bold",
        inputClassName
      )}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className: string;
  inputClassName: string;
}
