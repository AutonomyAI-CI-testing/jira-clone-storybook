import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

import { Button } from "./button/button";
import { Tooltip } from "./tooltip/tooltip";

/**
 * Standalone card reproduced from the "UI magician Agent" Figma frame.
 *
 * It is a presentational smoke test: it takes no props, holds no state and is
 * not wired into any route. Its root element carries `id="testElem"` so a test
 * can target it.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[508px] rounded-md bg-elevation-surface-raised p-10 font-primary text-font shadow-sm"
    >
      <header className="flex items-center justify-between">
        <h2 className="font-primary-bold text-xl">UI magician Agent</h2>
        <IoSettingsOutline
          aria-label="Agent settings"
          className="text-icon"
          role="img"
          size={28}
        />
      </header>

      <div className="mt-6 flex items-center gap-3 text-font-subtle">
        <IoChevronUp aria-hidden size={20} />
        <span className="truncate font-primary-light text-lg">
          From entire frame to a singl...
        </span>
      </div>

      <section className="mt-36">
        <div className="flex items-center gap-3">
          <IoChevronUp aria-hidden size={24} />
          <h3 className="font-primary-bold text-xl">Add New Design</h3>
        </div>

        <Field
          hint="The Figma token this agent uses to read your file."
          id="figma-personal-access-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
        />

        <Field
          hint="The Figma file URL this agent breaks down."
          id="figma-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/"
        />

        <div className="mt-8 flex gap-9">
          <Button
            className="h-14 w-[170px]"
            color="warning"
            size="lg"
            variant="contained"
          >
            Awesome
          </Button>
          <Button
            className="h-14 w-[170px]"
            color="warning"
            size="lg"
            variant="contained"
          >
            Prepare
          </Button>
        </div>
      </section>

      <h3 className="mt-20 font-primary-bold text-xl">Recent Breakdowns</h3>
    </div>
  );
};

/**
 * One labelled field of the card. The card holds no state, so the field is
 * read-only: it shows the frame's placeholder and cannot be typed into.
 */
const Field = ({ id, label, hint, placeholder }: FieldProps): JSX.Element => (
  <div className="mt-8">
    <div className="flex items-center gap-2">
      <label
        className="font-primary-light text-lg text-font-subtle"
        htmlFor={id}
      >
        {label}
      </label>
      <Tooltip title={hint}>
        <span className="flex items-center text-icon-subtle">
          <IoInformationCircleOutline aria-label={hint} role="img" size={20} />
        </span>
      </Tooltip>
    </div>
    <input
      className="mt-3 h-14 w-full rounded-md border border-border-bold bg-background-input px-4 font-primary-light text-lg text-font placeholder:text-font-subtlest"
      id={id}
      placeholder={placeholder}
      readOnly
      type="text"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  hint: string;
  placeholder: string;
}
