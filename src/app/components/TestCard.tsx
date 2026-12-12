import { useState } from "react";
import cx from "classix";
import { Button } from "@app/components/button";
import { Tooltip } from "@app/components/tooltip";

export const TestCard = (): JSX.Element => {
  const [isDesignSectionOpen, setIsDesignSectionOpen] = useState<boolean>(true);
  const [isAddNewDesignOpen, setIsAddNewDesignOpen] = useState<boolean>(true);

  return (
    <div
      id="testElem"
      className="w-[254px] rounded bg-elevation-surface-raised p-5 font-primary text-font shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs">UI magician Agent</span>
        <Tooltip title="Agent settings">
          <button
            type="button"
            aria-label="Open agent settings"
            className="rounded p-1 text-icon hover:bg-background-brand-subtlest hover:text-icon-brand"
          >
            <SettingsIcon />
          </button>
        </Tooltip>
      </div>

      <CollapsibleRow
        label="From entire frame to a single design"
        isOpen={isDesignSectionOpen}
        onToggle={() => setIsDesignSectionOpen((isOpen) => !isOpen)}
        className="mt-3"
      >
        <CollapsibleRow
          label="Add New Design"
          isOpen={isAddNewDesignOpen}
          onToggle={() => setIsAddNewDesignOpen((isOpen) => !isOpen)}
          className="pt-14"
        >
          <Field
            id="personal-access-token"
            label="Personal Access Token"
            placeholder="figd_xxxxxxxxxxxxxxxxxx"
            hint="Create a token in your Figma account settings and paste it here."
          />

          <Field
            id="design-url"
            label="Design URL"
            placeholder="https://www.figma.com/file/:"
            hint="Paste the link to the Figma file or frame you want broken down."
            className="mt-4"
          />

          <div className="mt-4 flex gap-4">
            <Button type="button" className="flex-1 text-2xs">
              Awesome
            </Button>
            <Button type="button" className="flex-1 text-2xs">
              Prepare
            </Button>
          </div>
        </CollapsibleRow>
      </CollapsibleRow>

      <h2 className="mt-12 text-xs text-font-subtle">Recent Breakdowns</h2>
    </div>
  );
};

const CollapsibleRow = ({
  label,
  isOpen,
  onToggle,
  className,
  children,
}: CollapsibleRowProps): JSX.Element => (
  <div className={className}>
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className="flex w-full items-center gap-2 rounded py-1 text-left hover:bg-background-neutral"
    >
      <ChevronIcon isOpen={isOpen} />
      <span className="min-w-0 truncate text-xs">{label}</span>
    </button>
    {isOpen && children}
  </div>
);

const Field = ({
  id,
  label,
  placeholder,
  hint,
  className,
}: FieldProps): JSX.Element => {
  const [isHintOpen, setIsHintOpen] = useState<boolean>(false);
  const hintId = `${id}-hint`;

  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <label htmlFor={id} className="text-2xs text-font-subtle">
          {label}
        </label>
        <Tooltip title={hint}>
          <button
            type="button"
            aria-label={`What is ${label}?`}
            aria-expanded={isHintOpen}
            aria-controls={hintId}
            onClick={() => setIsHintOpen((isOpen) => !isOpen)}
            className="rounded-full text-icon-subtle hover:text-icon"
          >
            <InfoIcon />
          </button>
        </Tooltip>
      </div>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        aria-describedby={isHintOpen ? hintId : undefined}
        className="mt-2 h-9 w-full rounded bg-background-input px-3 text-2xs outline outline-2 outline-border-input focus-visible:outline-border-brand placeholder:font-primary-light placeholder:text-font-subtlest"
      />
      {isHintOpen && (
        <p id={hintId} className="mt-1 font-primary-light text-2xs text-font-subtle">
          {hint}
        </p>
      )}
    </div>
  );
};

const ChevronIcon = ({ isOpen }: ChevronIconProps): JSX.Element => (
  <svg
    width="12"
    height="8"
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={cx(
      "shrink-0 text-icon transition-transform duration-200 ease-in-out",
      !isOpen && "rotate-180"
    )}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const SettingsIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6.5" />
    <path d="M8 7.2v4" strokeLinecap="round" />
    <circle cx="8" cy="4.8" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

interface CollapsibleRowProps {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
  children?: React.ReactNode;
}

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  hint: string;
  className?: string;
}

interface ChevronIconProps {
  isOpen: boolean;
}
