import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

import { Button } from "./button/button";

const inputClasses =
  "mt-3 w-full rounded border border-border-bold bg-background-input px-2 py-2 text-xs text-font placeholder:text-font-subtlest";

export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] bg-elevation-surface p-5 font-primary text-font"
  >
    <div className="flex items-center justify-between gap-2">
      <span className="font-primary-bold text-sm text-font-subtle">
        UI magician Agent
      </span>
      <FiSettings aria-hidden className="shrink-0 text-icon-subtle" size={16} />
    </div>

    <div className="mt-4 flex items-center gap-2 text-xs text-font-subtle">
      <FiChevronUp aria-hidden className="shrink-0" size={14} />
      <span className="truncate">From entire frame to a single frame</span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <FiChevronUp
        aria-hidden
        className="shrink-0 text-font-subtle"
        size={16}
      />
      <span className="font-primary-bold text-sm text-font-subtle">
        Add New Design
      </span>
    </div>

    <div className="mt-6 space-y-3">
      <Field
        id="test-card-access-token"
        name="accessToken"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <Field
        id="test-card-design-url"
        name="designUrl"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />
    </div>

    <div className="mt-5 flex items-center justify-center gap-4">
      <Button color="neutral" className="w-[85px] py-2.5 text-xs">
        Awesome
      </Button>
      <Button color="neutral" className="w-[85px] py-2.5 text-xs">
        Prepare
      </Button>
    </div>

    <h2 className="mt-12 font-primary-bold text-sm text-font-subtle">
      Recent Breakdowns
    </h2>
  </div>
);

const Field = ({ id, name, label, placeholder }: FieldProps) => (
  <div>
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-bold text-xs text-font-subtle"
      >
        {label}
      </label>
      <FiInfo aria-hidden className="shrink-0 text-icon-subtle" size={15} />
    </div>
    <input
      id={id}
      name={name}
      type="text"
      placeholder={placeholder}
      className={inputClasses}
    />
  </div>
);

interface FieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
}
