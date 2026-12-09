import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

import { Button } from "../button";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Smoke test only: it takes no props and no screen renders it, so it exists to
 * be looked at in the preview. Spacing, colours and typography are deliberately
 * approximate; the colours come from the app's own design tokens.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-black text-sm text-font">
        UI magician Agent
      </span>
      <FaCog aria-hidden="true" className="shrink-0 text-icon" size={14} />
    </div>

    <div className="mt-3 flex items-center gap-2">
      <FaChevronUp
        aria-hidden="true"
        className="shrink-0 text-font-subtlest"
        size={10}
      />
      <span className="truncate text-xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-8 flex items-center gap-2">
      <FaChevronUp
        aria-hidden="true"
        className="shrink-0 text-font"
        size={12}
      />
      <span className="font-primary-black text-sm text-font">
        Add New Design
      </span>
    </div>

    <Field
      id="test-card-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />

    <Field
      id="test-card-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
    />

    <div className="mt-6 flex gap-3">
      {["Awesome", "Prepare"].map((label) => (
        <Button
          key={label}
          type="button"
          color="warning"
          variant="contained"
          className="h-[37px] flex-1 text-xs"
        >
          {label}
        </Button>
      ))}
    </div>

    <h2 className="mt-8 font-primary-bold text-sm text-font">
      Recent Breakdowns
    </h2>
  </div>
);

const Field = ({ id, label, placeholder }: FieldProps) => (
  <div className="mt-6 flex flex-col">
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-xs text-font-subtle">
        {label}
      </label>
      <FaInfoCircle
        aria-hidden="true"
        className="shrink-0 text-icon"
        size={12}
      />
    </div>
    <input
      id={id}
      readOnly
      placeholder={placeholder}
      className="mt-2 w-full rounded border border-border-input bg-background-input px-2 py-[11px] text-xs text-font placeholder:text-font-subtlest"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}
