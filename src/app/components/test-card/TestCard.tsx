import cx from "classix";
import { FiSettings } from "react-icons/fi";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { RiArrowDropUpLine } from "react-icons/ri";

import { Button } from "@app/components/button";

const FIELDS = [
  {
    id: "test-card-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    inputClassName: "border border-border-bold",
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
    inputClassName: "border-2 border-border-bold",
  },
];

const ACTIONS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="relative flex min-h-[508px] w-[254px] flex-col overflow-hidden bg-elevation-surface-raised px-5 pb-8 pt-5 text-font"
  >
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[9px] bg-elevation-surface-overlay"
    />

    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-4">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Settings"
        className="shrink-0 rounded text-font-subtle hover:text-icon-brand"
      >
        <FiSettings aria-hidden="true" size={16} />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-2 text-font-subtle">
      <RiArrowDropUpLine aria-hidden="true" size={18} />
      <span className="font-primary-bold text-[11.5px] leading-4">
        From entire frame to a singl…
      </span>
    </div>

    <div className="mt-16 flex items-center gap-2">
      <RiArrowDropUpLine aria-hidden="true" size={20} />
      <span className="font-primary-bold text-[13.5px] leading-4">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex flex-col gap-3">
      {FIELDS.map((field) => (
        <div key={field.id} className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-font-subtle">
            <label
              htmlFor={field.id}
              className="font-primary-bold text-[11.5px] leading-4"
            >
              {field.label}
            </label>
            <HiOutlineInformationCircle aria-hidden="true" size={15} />
          </div>
          <input
            id={field.id}
            type="text"
            placeholder={field.placeholder}
            className={cx(
              "h-9 w-full bg-elevation-surface-overlay px-3 text-[11.5px] text-font placeholder:text-font-subtlest",
              field.inputClassName
            )}
          />
        </div>
      ))}
    </div>

    <div className="mt-6 flex gap-4">
      {ACTIONS.map((action) => (
        <Button
          key={action}
          className="h-[37px] w-[85px] font-primary-bold text-[11.5px]"
        >
          {action}
        </Button>
      ))}
    </div>

    <h3 className="mt-12 font-primary-bold text-[13.5px] leading-4">
      Recent Breakdowns
    </h3>
  </div>
);
