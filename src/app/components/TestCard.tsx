import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const ACTIONS = ["Awesome", "Prepare"] as const;

const ACTION_CLASS =
  "h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] font-semibold text-[#8c8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#000000] p-5 font-[Inter,sans-serif] text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] font-semibold leading-[16px]">
          UI magician Agent
        </span>
        <FiSettings
          aria-label="Settings"
          role="img"
          className="shrink-0 text-[16px]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp
          aria-hidden="true"
          className="shrink-0 text-[12px] text-[#8b9291]"
        />
        <span className="truncate text-[11.5px] font-semibold leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FiChevronUp
          aria-hidden="true"
          className="shrink-0 text-[12px] text-[#b2b2b1]"
        />
        <span className="text-[13.5px] font-semibold leading-[16px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <Field
        className="mt-[28px]"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-[39px] border border-[#a5adad] text-[11.5px]"
      />

      <Field
        className="mt-[10px]"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        inputClassName="h-[41px] border-2 border-[#929291] text-[10.5px]"
      />

      <div className="mt-[21px] flex gap-[17px] pl-[24px]">
        {ACTIONS.map((action) => (
          <button key={action} type="button" className={ACTION_CLASS}>
            {action}
          </button>
        ))}
      </div>

      <h2 className="mt-[46px] text-[13.5px] font-semibold leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const Field = ({
  className,
  label,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#a4a4a3]">
          {label}
        </span>
        <FiInfo
          aria-hidden="true"
          className="shrink-0 text-[15px] text-[#a4a4a3]"
        />
      </div>
      <input
        type="text"
        readOnly
        aria-label={label}
        placeholder={placeholder}
        className={`mt-[10px] w-full bg-[#272822] px-[21px] font-semibold text-[#737470] placeholder:text-[#737470] ${inputClassName}`}
      />
    </div>
  );
};

interface FieldProps {
  className: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}
