import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";
import { Button } from "@app/components/button";

/**
 * Smoke-test card: a self-contained reproduction of the "UI magician Agent"
 * panel. It takes no props, holds no state and is not wired to the app.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col gap-6 bg-elevation-surface-raised p-5 font-primary text-font shadow-sm"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <FaCog className="shrink-0 text-icon-subtle" size={16} />
    </div>

    <div className="flex items-center gap-2">
      <FaChevronUp className="shrink-0 text-icon-subtle" size={12} />
      <span className="truncate font-primary-light text-2xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <FaChevronUp className="shrink-0 text-icon-subtle" size={14} />
        <span className="font-primary-bold text-xs text-font-subtle">
          Add New Design
        </span>
      </div>

      <Field label="Personal Access Token" value="figd_xxxxxxxxxxxxxxxxxx" />
      <Field label="Design URL" value="https://www.figma.com/file/:" />
    </div>

    <div className="flex justify-center gap-4">
      <Button className="min-w-[85px] text-2xs">Awesome</Button>
      <Button className="min-w-[85px] text-2xs">Prepare</Button>
    </div>

    <span className="font-primary-bold text-xs">Recent Breakdowns</span>
  </div>
);

const Field = ({ label, value }: FieldProps): JSX.Element => (
  <label className="flex flex-col gap-2">
    <span className="flex items-center gap-2 font-primary-light text-2xs text-font-subtle">
      {label}
      <FaInfoCircle className="shrink-0 text-icon-subtle" size={14} />
    </span>
    <input
      type="text"
      readOnly
      defaultValue={value}
      aria-label={label}
      className="h-[36px] rounded-md border-none bg-background-input px-4 font-primary-light text-2xs text-font-subtlest outline outline-2 outline-border-input"
    />
  </label>
);

interface FieldProps {
  label: string;
  value: string;
}
