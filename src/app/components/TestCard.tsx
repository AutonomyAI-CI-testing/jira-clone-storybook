import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { Button } from "@app/components/button";

interface TestCardFieldProps {
  id: string;
  label: string;
  placeholder: string;
}

const TestCardField = ({ id, label, placeholder }: TestCardFieldProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-bold text-xs text-font-subtle"
      >
        {label}
      </label>
      <IoInformationCircleOutline
        aria-hidden
        className="h-[15px] w-[15px] text-font-subtle"
      />
    </div>
    <input
      id={id}
      readOnly
      placeholder={placeholder}
      className="h-9 rounded border border-border-bold bg-background-input px-2 text-xs text-font placeholder:text-font-subtlest"
    />
  </div>
);

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * It exists as a smoke test for adding a brand-new component end to end: it
 * takes no props, holds no state, and no route mounts it. The two actions are
 * inert on purpose — nothing here is wired to anything.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col rounded-md bg-elevation-surface-overlay p-5 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-sm">UI magician Agent</h2>
      <IoSettingsOutline aria-hidden className="h-4 w-4" />
    </div>

    <div className="mt-5 flex items-center gap-2">
      <IoChevronUp aria-hidden className="h-2 w-2 text-font-subtle" />
      <span className="truncate text-xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <IoChevronUp aria-hidden className="h-3 w-3" />
      <h3 className="font-primary-bold text-sm">Add New Design</h3>
    </div>

    <div className="mt-7 flex flex-col gap-3">
      <TestCardField
        id="test-card-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <TestCardField
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />
    </div>

    <div className="mt-5 flex justify-center gap-4">
      <Button color="warning" className="h-9 w-[85px] text-xs">
        Awesome
      </Button>
      <Button color="warning" className="h-9 w-[85px] text-xs">
        Prepare
      </Button>
    </div>

    <h3 className="mt-12 font-primary-bold text-sm">Recent Breakdowns</h3>
  </div>
);
