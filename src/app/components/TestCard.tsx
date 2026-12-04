import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

import { Button } from "@app/components/button";

/**
 * Smoke-test component built from a Figma design frame ("UI magician Agent").
 * Self-contained: it takes no props and holds no state — every control is visual only.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[430px] rounded-md bg-elevation-surface-overlay p-6 font-primary text-font shadow-lg"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-xl">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Open settings"
        className="cursor-pointer rounded-full p-1 text-icon transition hover:bg-background-neutral hover:text-icon-brand"
      >
        <IoSettingsOutline size={24} />
      </button>
    </div>

    <div className="mt-8 flex items-center gap-2 text-font-subtle">
      <IoChevronUpOutline size={18} />
      <span className="truncate font-primary-light">
        From entire frame to a singl...
      </span>
    </div>

    <h3 className="mt-10 flex items-center gap-2 font-primary-bold text-xl">
      <IoChevronUpOutline size={20} />
      Add New Design
    </h3>

    <div className="mt-6 flex flex-col gap-5">
      <Field
        id="personal-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
      />
      <Field
        id="design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/"
      />
    </div>

    <div className="mt-8 flex gap-6">
      <Button type="button" className="flex-1 py-3">
        Awesome
      </Button>
      <Button type="button" color="neutral" className="flex-1 py-3">
        Prepare
      </Button>
    </div>

    <h3 className="mt-10 font-primary-bold text-xl">Recent Breakdowns</h3>
  </div>
);

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="font-primary-bold">
        {label}
      </label>
      <IoInformationCircleOutline size={18} className="text-icon" />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="rounded-md border-none bg-background-input p-3 text-font outline outline-2 outline-transparent transition placeholder:text-font-subtle hover:bg-background-input-hovered focus-visible:bg-background-input-pressed focus-visible:outline-border-brand"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}
