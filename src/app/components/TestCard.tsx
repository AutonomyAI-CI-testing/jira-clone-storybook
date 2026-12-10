import { useState } from "react";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import cx from "classix";

interface ChevronProps {
  expanded: boolean;
  size: number;
  className?: string;
}

const Chevron = ({ expanded, size, className }: ChevronProps): JSX.Element => (
  <IoChevronUp
    aria-hidden
    size={size}
    className={cx(
      "shrink-0 transition-transform duration-200",
      !expanded && "rotate-180",
      className
    )}
  />
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

const Field = ({
  id,
  label,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => {
  const [value, setValue] = useState("");

  return (
    <div>
      <div className="flex items-center gap-1.5">
        <label
          htmlFor={id}
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          {label}
        </label>
        <span role="img" aria-label={`More information about ${label}`}>
          <IoInformationCircleOutline
            aria-hidden
            size={15}
            className="text-[#a4a4a3]"
          />
        </span>
      </div>
      <input
        id={id}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        className={cx(
          "mt-3 h-9 w-full bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#b5b5b5] outline-none placeholder:text-[#737470]",
          inputClassName
        )}
      />
    </div>
  );
};

interface ActionButtonProps {
  label: string;
}

const ActionButton = ({ label }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
  >
    {label}
  </button>
);

export const TestCard = (): JSX.Element => {
  const [addDesignExpanded, setAddDesignExpanded] = useState(true);

  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 py-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Open agent settings"
          className="shrink-0"
        >
          <IoSettingsOutline aria-hidden size={16} className="text-[#b5b5b5]" />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <Chevron expanded size={10} className="text-[#8b9291]" />
        <p className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      <button
        type="button"
        aria-expanded={addDesignExpanded}
        onClick={() => setAddDesignExpanded((expanded) => !expanded)}
        className="mt-[62px] flex w-fit items-center gap-1.5"
      >
        <Chevron
          expanded={addDesignExpanded}
          size={12}
          className="text-[#b2b2b1]"
        />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </button>

      {addDesignExpanded ? (
        <div className="flex flex-col gap-[11px] pt-[28px]">
          <Field
            id="test-card-personal-access-token"
            label="Personal Access Token"
            placeholder="figd_xxxxxxxxxxxxxxxxxx"
            inputClassName="border border-[#a5adad]"
          />
          <Field
            id="test-card-design-url"
            label="Design URL"
            placeholder="https://www.figma.com/file/:"
            inputClassName="border-2 border-[#929291]"
          />
          <div className="flex gap-[17px] pl-6 pt-[11px]">
            <ActionButton label="Awesome" />
            <ActionButton label="Prepare" />
          </div>
        </div>
      ) : null}

      <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
