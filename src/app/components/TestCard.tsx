import { FaCaretDown, FaCaretUp } from "react-icons/fa";
import { FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "./button/button";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-overlay p-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <FiSettings aria-hidden className="shrink-0 text-icon-subtle" size={16} />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FaCaretUp aria-hidden className="shrink-0 text-icon-subtle" size={10} />
      <span className="truncate font-primary-light text-2xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <FaCaretDown
        aria-hidden
        className="shrink-0 text-icon-subtle"
        size={12}
      />
      <span className="font-primary-bold text-xs text-font-subtle">
        Add New Design
      </span>
    </div>

    <Field
      id="test-card-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-7"
    />

    <Field
      id="test-card-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-3"
    />

    <div className="mt-5 flex justify-center gap-4">
      <Button color="warning" className="px-4 py-2 font-primary-bold text-2xs">
        Awesome
      </Button>
      <Button color="warning" className="px-4 py-2 font-primary-bold text-2xs">
        Prepare
      </Button>
    </div>

    <span className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({ id, label, placeholder, className }: FieldProps) => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-bold text-2xs text-font-subtle"
      >
        {label}
      </label>
      <FiInfo aria-hidden className="shrink-0 text-icon-subtle" size={15} />
    </div>
    <input
      id={id}
      placeholder={placeholder}
      className="mt-2.5 w-full rounded-md border border-border-input bg-background-input p-3 font-primary text-2xs text-font outline-2 placeholder:font-primary-light placeholder:text-2xs placeholder:text-font-subtlest"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
}
