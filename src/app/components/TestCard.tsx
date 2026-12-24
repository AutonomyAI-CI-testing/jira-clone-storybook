import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "@app/components/button";

const Field = ({ id, label, placeholder, className }: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-2xs text-font-subtle">
        {label}
      </label>
      <FiInfo aria-hidden size={15} className="text-icon-subtle" />
    </div>
    <input
      id={id}
      readOnly
      placeholder={placeholder}
      className="mt-3 h-9 w-full rounded bg-background-input px-3 text-2xs text-font outline outline-2 outline-border-input placeholder:text-font-subtlest"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
}

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-elevation-surface-sunken p-5 font-primary-light text-font"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-primary-bold text-xs text-font-subtle">
          UI magician Agent
        </h1>
        <FiSettings aria-hidden size={16} className="text-icon" />
      </div>

      <div className="mt-8 flex items-center gap-3">
        <FiChevronUp aria-hidden size={14} className="text-icon" />
        <span className="text-2xs text-font-subtlest">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20">
        <div className="flex items-center gap-3">
          <FiChevronUp aria-hidden size={14} className="text-icon" />
          <h2 className="font-primary-bold text-xs text-font-subtle">
            Add New Design
          </h2>
        </div>

        <Field
          id="test-card-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-10"
        />
        <Field
          id="test-card-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          className="mt-8"
        />

        <div className="mt-6 flex gap-4">
          <Button color="warning" className="w-[85px] text-2xs">
            Awesome
          </Button>
          <Button color="warning" className="w-[85px] text-2xs">
            Prepare
          </Button>
        </div>
      </div>

      <h2 className="mt-12 font-primary-bold text-xs text-font-subtle">
        Recent Breakdowns
      </h2>
    </div>
  );
};
