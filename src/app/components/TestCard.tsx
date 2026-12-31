import type { ReactNode } from "react";
import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "@app/components/button/button";

/**
 * Static layout of the "Add New Design" panel from the attached Figma frame.
 * Self-contained on purpose: no props, no state, no data.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="dark flex w-[254px] flex-col bg-elevation-surface p-5 font-primary text-font"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-sm text-font-subtle">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Settings"
          className="flex items-center justify-center rounded text-font-subtle hover:text-font-brand"
        >
          <FiSettings size={15} aria-hidden />
        </button>
      </div>

      <ChevronRow className="mt-6">
        <span className="font-primary text-xs text-font-subtlest">
          From entire frame to a singl...
        </span>
      </ChevronRow>

      <div className="mt-16 flex flex-col">
        <ChevronRow>
          <h3 className="font-primary-bold text-sm text-font-subtle">
            Add New Design
          </h3>
        </ChevronRow>

        <div className="mt-8">
          <Field
            label="Personal Access Token"
            defaultValue="figd_xxxxxxxxxxxxxxxxxx"
          />
        </div>

        <div className="mt-3">
          <Field
            label="Design URL"
            defaultValue="https://www.figma.com/file/:"
            inputClassName="text-2xs"
          />
        </div>

        <div className="mt-6 flex gap-4">
          {["Awesome", "Prepare"].map((label) => (
            <Button
              key={label}
              color="warning"
              variant="contained"
              className="min-w-[85px] text-xs"
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      <h2 className="mt-12 font-primary-bold text-sm text-font-subtle">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const ChevronRow = ({ children, className }: ChevronRowProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <FiChevronUp size={14} className="text-font-subtle" aria-hidden />
    {children}
  </div>
);

const Field = ({
  label,
  defaultValue,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-2">
      <span className="font-primary-bold text-xs text-font-subtle">
        {label}
      </span>
      <FiInfo size={14} className="text-font-subtle" aria-hidden />
    </div>
    <input
      type="text"
      readOnly
      aria-label={label}
      defaultValue={defaultValue}
      className={cx(
        "h-[36px] w-full rounded border-none bg-background-input px-4 font-primary text-xs text-font-subtle outline outline-2 outline-border-bold",
        inputClassName
      )}
    />
  </div>
);

interface ChevronRowProps {
  children: ReactNode;
  className?: string;
}

interface FieldProps {
  label: string;
  defaultValue: string;
  inputClassName?: string;
}
