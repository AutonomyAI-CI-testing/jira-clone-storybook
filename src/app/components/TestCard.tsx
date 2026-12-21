import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

// Panel reproduced from the "UI magician Agent" Figma frame. The frame is dark,
// so the panel carries the dark theme class to resolve the dark token set
// whatever theme the surrounding app is in.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "dark flex min-h-[508px] w-[254px] flex-col px-5 py-5",
      "bg-elevation-surface-sunken font-primary text-font"
    )}
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <FaCog size={14} className="text-font-subtle" aria-hidden />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FaChevronUp size={8} aria-hidden />
      <span className="font-primary-bold text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <FaChevronUp size={12} aria-hidden />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <FieldLabel className="mt-7">Personal Access Token</FieldLabel>
    <PanelInput
      ariaLabel="Personal Access Token"
      defaultValue="figd_xxxxxxxxxxxxxxxxxx"
    />

    <FieldLabel className="mt-3">Design URL</FieldLabel>
    <PanelInput
      ariaLabel="Design URL"
      defaultValue="https://www.figma.com/file/:"
      border="thick"
    />

    <div className="ml-6 mt-6 flex gap-4">
      <button type="button" className={actionClass}>
        Awesome
      </button>
      <button type="button" className={actionClass}>
        Prepare
      </button>
    </div>

    <span className="mt-12 font-primary-bold text-xs">Recent Breakdowns</span>
  </div>
);

const actionClass = cx(
  "flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded",
  "bg-background-brand-bold font-primary-bold text-2xs text-font-inverse",
  "hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
);

const FieldLabel = ({ children, className }: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-4", className)}>
    <span className="font-primary-bold text-2xs text-font-subtle">
      {children}
    </span>
    <FaInfoCircle size={15} className="text-font-subtle" aria-hidden />
  </div>
);

const PanelInput = ({
  ariaLabel,
  defaultValue,
  border = "thin",
}: PanelInputProps): JSX.Element => (
  <input
    type="text"
    readOnly
    aria-label={ariaLabel}
    defaultValue={defaultValue}
    className={cx(
      "mt-3 h-9 w-full bg-background-input px-3 font-primary-bold text-2xs text-font-subtlest",
      border === "thick"
        ? "border-2 border-border-bold"
        : "border border-border-bold"
    )}
  />
);

interface FieldLabelProps {
  children: string;
  className?: string;
}

interface PanelInputProps {
  ariaLabel: string;
  defaultValue: string;
  border?: "thin" | "thick";
}
