import cx from "classix";

const icons = {
  gear: "/images/test-card/gear.png",
  caretSmall: "/images/test-card/caret-small.png",
  caret: "/images/test-card/caret.png",
  info: "/images/test-card/info.png",
};

const buttonLabels = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 py-5 font-primary text-2xs"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-xs text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <img
          src={icons.gear}
          alt=""
          aria-hidden="true"
          className="h-4 w-3.5 shrink-0"
        />
      </div>

      <p className="mt-4 flex items-center gap-2 text-[#8b9291]">
        <img
          src={icons.caretSmall}
          alt=""
          aria-hidden="true"
          className="h-[5px] w-2 shrink-0"
        />
        <span className="truncate">From entire frame to a single frame</span>
      </p>

      <h3 className="mt-20 flex items-center gap-2 font-primary-bold text-xs text-[#b2b2b1]">
        <img
          src={icons.caret}
          alt=""
          aria-hidden="true"
          className="h-2 w-3 shrink-0"
        />
        Add New Design
      </h3>

      <Field
        id="test-card-personal-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-7"
        inputClassName="h-9 border border-[#a5adad] text-[#737470] placeholder:text-[#737470]"
      />

      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-3"
        inputClassName="h-[37px] border-2 border-[#929291] text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="ml-6 mt-5 flex gap-4">
        {buttonLabels.map((label) => (
          <button
            key={label}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-2xs text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <h3 className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const Field = ({
  id,
  label,
  placeholder,
  className,
  inputClassName,
}: FieldProps): JSX.Element => {
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <label htmlFor={id} className="text-2xs text-[#a4a4a3]">
          {label}
        </label>
        <img
          src={icons.info}
          alt=""
          aria-hidden="true"
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>
      <input
        id={id}
        type="text"
        autoComplete="off"
        placeholder={placeholder}
        className={cx(
          "mt-3 w-full bg-[#272822] px-[19px] text-2xs",
          inputClassName
        )}
      />
    </div>
  );
};

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
  inputClassName?: string;
}
