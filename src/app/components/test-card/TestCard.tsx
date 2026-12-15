import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test card reproducing the "UI magician Agent" panel from the Figma
 * frame. It is self-contained: no props, no state and no data, and no screen
 * renders it — it exists only to be previewed on its own.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div className="w-[254px] bg-[#1C1D17] p-5 font-primary" id="testElem">
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          aria-label="Open agent settings"
          className="text-[#b5b5b5]"
          title="Open agent settings"
          type="button"
        >
          <FiSettings size={16} />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#8b9291]">
        <FiChevronUp size={12} />
        <span>From entire frame to a singl...</span>
      </div>

      <h3 className="mt-16 flex items-center gap-2 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        <FiChevronUp size={14} />
        Add New Design
      </h3>

      <Field
        boxClassName="outline outline-1 outline-[#a5adad]"
        className="mt-7"
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        placeholderClassName="placeholder:text-[#737470]"
        textClassName="text-[11.5px]"
      />
      <Field
        boxClassName="outline outline-2 outline-[#929291]"
        className="mt-3"
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        placeholderClassName="placeholder:text-[#71726e]"
        textClassName="text-[10.5px]"
      />

      <div className="mt-5 flex items-center justify-center gap-[17px]">
        <button
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
          type="button"
        >
          Awesome
        </button>
        <button
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
          type="button"
        >
          Prepare
        </button>
      </div>

      <h3 className="mt-12 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const Field = ({
  id,
  label,
  placeholder,
  className = "",
  boxClassName,
  textClassName,
  placeholderClassName,
}: FieldProps): JSX.Element => {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <label
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
          htmlFor={id}
        >
          {label}
        </label>
        <FiInfo
          aria-label={`More information about ${label}`}
          className="text-[#a4a4a3]"
          role="img"
          size={15}
        />
      </div>
      <input
        className={`mt-3 h-[36px] w-full rounded-none bg-[#272822] px-2 text-[#b5b5b5] ${textClassName} ${boxClassName} ${placeholderClassName}`}
        id={id}
        placeholder={placeholder}
        type="text"
      />
    </div>
  );
};

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
  boxClassName: string;
  textClassName: string;
  placeholderClassName: string;
}

export default TestCard;
