import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-black font-primary-bold text-[11.5px] leading-[1.21]"
    >
      <header className="flex items-center justify-between px-5 pt-5">
        <span className="text-[13.5px] text-[#b5b5b5]">UI magician Agent</span>
        <button
          type="button"
          aria-label="Agent settings"
          className="text-[#b5b5b5]"
        >
          <IoSettingsOutline size={16} aria-hidden />
        </button>
      </header>

      <button
        type="button"
        className="mt-4 flex items-center gap-2 px-5 text-left text-[#8b9291]"
      >
        <IoChevronUp size={10} aria-hidden />
        <span>From entire frame to a singl...</span>
      </button>

      <div className="mt-[76px] flex items-center gap-2 px-5">
        <IoChevronUp size={13} aria-hidden />
        <span className="text-[13.5px] text-[#b2b2b1]">Add New Design</span>
      </div>

      <Field
        id="testcard-access-token"
        label="Personal Access Token"
        labelClassName="text-[#a4a4a3]"
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-9 border border-[#a5adad] text-[#737470]"
      />

      <Field
        id="testcard-design-url"
        label="Design URL"
        labelClassName="text-[#a3a3a2]"
        defaultValue="https://www.figma.com/file/:"
        inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] text-[#71726e]"
      />

      <div className="mt-5 flex gap-4 pl-[44px]">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      <h2 className="mt-[46px] px-5 text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const Field = ({
  id,
  label,
  labelClassName,
  defaultValue,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className="mt-3 px-5">
    <div className={cx("flex items-center gap-2", labelClassName)}>
      <label htmlFor={id}>{label}</label>
      <IoInformationCircleOutline size={15} aria-hidden />
    </div>
    <input
      id={id}
      defaultValue={defaultValue}
      className={cx(
        "mt-3 w-[211px] bg-[#272822] px-[19px] outline-none",
        inputClassName
      )}
    />
  </div>
);

const ActionButton = ({ children }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078]"
  >
    {children}
  </button>
);

interface FieldProps {
  id: string;
  label: string;
  labelClassName: string;
  defaultValue: string;
  inputClassName: string;
}

interface ActionButtonProps {
  children: string;
}
