import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

import { Button } from "@app/components/button/button";

const Field = ({
  id,
  label,
  placeholder,
  className,
  inputClassName,
}: FieldProps) => (
  <div className={className}>
    <label
      htmlFor={id}
      className="flex items-center gap-2 font-primary-bold text-2xs text-font-subtle"
    >
      {label}
      <FiInfo aria-hidden size={14} className="text-icon-subtle" />
    </label>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-2.5 h-9 w-full rounded bg-elevation-surface-overlay px-3 font-primary-light text-2xs text-font placeholder:text-font-subtlest",
        inputClassName
      )}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
  inputClassName?: string;
}

export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] bg-elevation-surface-sunken px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-font-subtle">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Agent settings"
        className="flex items-center justify-center rounded p-1 text-icon-subtle"
      >
        <FiSettings aria-hidden size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={12} className="text-icon-subtle" />
      <span className="font-primary-bold text-2xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={14} className="text-icon-subtle" />
      <span className="font-primary-bold text-xs text-font-subtle">
        Add New Design
      </span>
    </div>

    <Field
      id="test-card-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-7"
      inputClassName="border border-border-input"
    />

    <Field
      id="test-card-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-3"
      inputClassName="border-2 border-border-bold"
    />

    <div className="mt-[22px] flex justify-center gap-4">
      <Button type="button" color="warning" className="h-[37px] w-[85px]">
        Awesome
      </Button>
      <Button type="button" color="warning" className="h-[37px] w-[85px]">
        Prepare
      </Button>
    </div>

    <h2 className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </h2>
  </div>
);
