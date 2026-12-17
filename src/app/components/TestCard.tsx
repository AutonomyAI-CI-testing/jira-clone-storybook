import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

import { Button } from "./button";

const FIELD_CLASSES =
  "mt-2 w-full rounded bg-background-input p-2.5 font-primary-light text-2xs text-font placeholder:text-font-subtlest";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-sunken px-5 pt-5 pb-10 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary text-xs">UI magician Agent</span>
      <FaCog aria-hidden size={16} className="text-icon-subtle" />
    </div>

    <div className="mt-5 flex items-center gap-2 text-font-subtle">
      <FaChevronUp aria-hidden size={10} className="shrink-0" />
      <span className="truncate font-primary-light text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-12 flex items-center gap-2">
      <FaChevronUp aria-hidden size={12} className="shrink-0" />
      <span className="font-primary text-xs">Add New Design</span>
    </div>

    <label className="mt-7 block">
      <span className="flex items-center gap-2 font-primary-light text-2xs text-font-subtle">
        Personal Access Token
        <FaInfoCircle aria-hidden size={14} className="shrink-0" />
      </span>
      <input
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={`border border-border-bold ${FIELD_CLASSES}`}
      />
    </label>

    <label className="mt-5 block">
      <span className="flex items-center gap-2 font-primary-light text-2xs text-font-subtle">
        Design URL
        <FaInfoCircle aria-hidden size={14} className="shrink-0" />
      </span>
      <input
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={`border-2 border-border-bold ${FIELD_CLASSES}`}
      />
    </label>

    <div className="mt-8 flex gap-4">
      <Button type="button" className="w-[85px] text-2xs">
        Awesome
      </Button>
      <Button type="button" className="w-[85px] text-2xs">
        Prepare
      </Button>
    </div>

    <span className="mt-12 font-primary text-xs">Recent Breakdowns</span>
  </div>
);
