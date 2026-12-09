import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

import { Button } from "@app/components/button";

/**
 * A static, self-contained rendering of the "Add New Design" panel from the
 * Figma frame. It takes no props and holds no state: every value on screen is
 * fixed, so the same card renders wherever it is placed.
 *
 * Colours, type and radii come from the semantic tokens, so the card follows
 * whichever theme is active.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-sunken p-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <FiSettings size={16} className="text-font-subtle" aria-hidden />
    </div>

    <div className="mt-4 flex items-center gap-2 text-font-subtlest">
      <FiChevronUp size={12} aria-hidden />
      <span className="truncate font-primary-light text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <FiChevronUp size={12} className="text-font-subtle" aria-hidden />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <Field
      className="mt-7"
      id="testElem-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />
    <Field
      className="mt-2.5"
      id="testElem-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
    />

    <div className="mt-5 flex gap-4">
      <Button type="button" className="w-[85px] font-primary-bold text-xs">
        Awesome
      </Button>
      <Button type="button" className="w-[85px] font-primary-bold text-xs">
        Prepare
      </Button>
    </div>

    <div className="mt-11 font-primary-bold text-xs">Recent Breakdowns</div>
  </div>
);

/**
 * One labelled text field of the card: the label with its info glyph, and the
 * field itself. The field is uncontrolled and inert — the card is a static
 * rendering, so nothing is submitted.
 */
const Field = ({
  id,
  label,
  placeholder,
  className,
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-light text-2xs text-font-subtle"
      >
        {label}
      </label>
      <FiInfo size={14} className="text-font-subtlest" aria-hidden />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="mt-2.5 h-10 w-full rounded border-none bg-background-input px-3 font-primary-light text-2xs text-font outline outline-2 outline-border-input placeholder:text-font-subtlest"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
}
