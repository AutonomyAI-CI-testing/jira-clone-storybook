import { useId } from "react";
import { BsChevronUp, BsGear, BsInfoCircle } from "react-icons/bs";
import { Button } from "./button/button";

/**
 * Self-contained rendering of the "UI magician Agent" Figma frame
 * (Test Page - Simple, node 2-2).
 *
 * Presentational only: it takes no props and wires no behaviour, so the gear and
 * the two info glyphs are drawn as decorative marks rather than as controls that
 * would do nothing when used.
 */
export const TestCard = (): JSX.Element => {
  const tokenFieldId = useId();
  const designUrlFieldId = useId();

  return (
    <div
      id="testElem"
      className="w-[254px] bg-elevation-surface p-5 font-primary text-font"
    >
      <div className="flex items-start justify-between gap-2">
        <h1 className="font-primary-bold text-sm">UI magician Agent</h1>
        <BsGear aria-hidden className="shrink-0 text-icon-subtle" size={16} />
      </div>

      <p className="mt-4 flex items-center gap-2 text-2xs text-font-subtle">
        <BsChevronUp aria-hidden className="shrink-0" size={12} />
        <span className="truncate">From entire frame to a singl...</span>
      </p>

      <h2 className="mt-16 flex items-center gap-2 font-primary-bold text-sm">
        <BsChevronUp aria-hidden className="shrink-0" size={12} />
        Add New Design
      </h2>

      <div className="mt-6 flex flex-col gap-3">
        <LabeledField
          id={tokenFieldId}
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
        <LabeledField
          id={designUrlFieldId}
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
        />
      </div>

      <div className="mt-5 flex justify-center gap-4">
        <Button className="w-[85px]">Awesome</Button>
        <Button className="w-[85px]">Prepare</Button>
      </div>

      <h2 className="mt-12 font-primary-bold text-sm">Recent Breakdowns</h2>
    </div>
  );
};

interface LabeledFieldProps {
  id: string;
  label: string;
  placeholder: string;
}

const LabeledField = ({
  id,
  label,
  placeholder,
}: LabeledFieldProps): JSX.Element => (
  <div>
    <label
      htmlFor={id}
      className="flex items-center gap-2 text-2xs text-font-subtle"
    >
      {label}
      <BsInfoCircle
        aria-hidden
        className="shrink-0 text-icon-subtle"
        size={14}
      />
    </label>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="mt-2 w-full rounded border border-border-input bg-background-input p-3 text-2xs text-font placeholder:text-font-subtlest"
    />
  </div>
);
