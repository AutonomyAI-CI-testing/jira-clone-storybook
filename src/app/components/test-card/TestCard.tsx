import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { Button } from "@app/components/button/button";

/**
 * The labelled fields of the "Add New Design" form, in the order the frame shows
 * them. Both are read-only presentation: the component takes no props and holds
 * no state.
 */
const FIELDS = [
  { label: "Personal Access Token", value: "figd_xxxxxxxxxxxxxxxxxx" },
  { label: "Design URL", value: "https://www.figma.com/file/:" },
];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-overlay p-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs">UI magician Agent</span>
      <IoSettingsOutline aria-hidden="true" size={16} />
    </div>

    <div className="mt-4 flex items-center gap-2 text-2xs text-font-subtle">
      <IoChevronUp aria-hidden="true" size={12} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-20 flex items-center gap-2 text-xs">
      <IoChevronUp aria-hidden="true" size={14} />
      <span>Add New Design</span>
    </div>

    <div className="mt-7 flex flex-col gap-3">
      {FIELDS.map((field) => (
        <div key={field.label} className="flex flex-col">
          <span className="flex items-center gap-5 text-2xs text-font-subtle">
            {field.label}
            <IoInformationCircleOutline aria-hidden="true" size={15} />
          </span>
          <div className="mt-2.5 flex h-9 items-center rounded-md bg-background-input px-3 text-2xs text-font-subtlest outline outline-2 outline-border-input">
            {field.value}
          </div>
        </div>
      ))}
    </div>

    <div className="mt-6 flex justify-center gap-4">
      <Button className="w-[86px] text-2xs">Awesome</Button>
      <Button className="w-[86px] text-2xs">Prepare</Button>
    </div>

    <p className="mt-12 text-xs">Recent Breakdowns</p>
  </div>
);
