import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-elevation-surface px-5 py-5 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-xs text-font-subtle">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Open settings"
        className="flex cursor-pointer items-center justify-center rounded text-font-subtle"
      >
        <FiSettings aria-hidden="true" size={16} />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        size={14}
        className="text-font-subtlest"
      />
      <span className="text-2xs text-font-subtlest">
        From entire frame to a singl…
      </span>
    </div>

    <div className="mt-16 flex items-center gap-2">
      <FiChevronUp aria-hidden="true" size={14} className="text-font-subtle" />
      <h3 className="font-primary-bold text-xs text-font-subtle">
        Add New Design
      </h3>
    </div>

    <div className="mt-10 flex flex-col gap-3">
      <Field
        id="test-card-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />
    </div>

    <div className="mt-4 flex gap-4 pl-6">
      <Button color="primary" className="w-[85px] text-2xs">
        Awesome
      </Button>
      <Button color="primary" className="w-[85px] text-2xs">
        Prepare
      </Button>
    </div>

    <h3 className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </h3>
  </div>
);

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-2">
    <label
      htmlFor={id}
      className="flex items-center gap-1.5 text-2xs text-font-subtle"
    >
      {label}
      <FiInfo aria-hidden="true" size={15} />
    </label>
    <input
      id={id}
      type="text"
      readOnly
      placeholder={placeholder}
      className="w-full rounded border border-border bg-background-neutral px-3 py-2 text-2xs text-font-subtle placeholder:text-font-subtlest"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}
