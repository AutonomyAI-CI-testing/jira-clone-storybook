import type { ReactNode } from "react";
import cx from "classix";
import { FaChevronUp } from "react-icons/fa";
import { IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";

import { Button } from "./button";

interface FieldProps {
  label: string;
  placeholder: string;
}

/** A labelled, single-line input with its info icon, as the design stacks them. */
const Field = ({ label, placeholder }: FieldProps) => (
  <label className="flex flex-col gap-1.5">
    <span className="flex items-center gap-2">
      <span className="font-primary-bold text-xs text-font-subtle">
        {label}
      </span>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className="shrink-0 text-icon-subtle"
      />
    </span>
    <input
      type="text"
      placeholder={placeholder}
      className="w-full rounded border border-border-bold bg-background-input px-3 py-2 text-xs text-font placeholder:text-font-subtlest"
    />
  </label>
);

interface CollapsibleRowProps {
  children: ReactNode;
  className?: string;
}

/** A collapsed section row: chevron plus its label. */
const CollapsibleRow = ({ children, className }: CollapsibleRowProps) => (
  <div className={cx("flex items-center gap-2", className)}>
    <FaChevronUp aria-hidden size={10} className="shrink-0 text-icon-subtle" />
    {children}
  </div>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface px-5 py-5 text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-sm">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Open settings"
        className="flex cursor-pointer items-center justify-center rounded p-1 text-icon hover:bg-background-brand-subtlest hover:text-icon-brand"
      >
        <IoSettingsOutline aria-hidden size={18} />
      </button>
    </div>

    <CollapsibleRow className="mt-2 text-xs text-font-subtle">
      From entire frame to a singl...
    </CollapsibleRow>

    <CollapsibleRow className="mt-16 font-primary-bold text-sm">
      Add New Design
    </CollapsibleRow>

    <div className="mt-7 flex flex-col gap-5">
      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <Field label="Design URL" placeholder="https://www.figma.com/file/:" />
    </div>

    <div className="mt-5 flex gap-4">
      <Button color="warning" className="min-w-[85px]">
        Awesome
      </Button>
      <Button color="warning" className="min-w-[85px]">
        Prepare
      </Button>
    </div>

    <h2 className="mt-12 font-primary-bold text-sm">Recent Breakdowns</h2>
  </div>
);
