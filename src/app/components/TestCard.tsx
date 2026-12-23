import {
  HiChevronDown,
  HiChevronUp,
  HiCog,
  HiInformationCircle,
} from "react-icons/hi";

import { Button } from "@app/components/button/button";

/**
 * Static layout of the "UI magician Agent" Figma frame.
 * Prop-free and self-contained: every string is the frame's own copy.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col rounded bg-elevation-surface-sunken p-5 text-font"
  >
    {/* Panel header */}
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <HiCog aria-hidden size={16} className="text-icon-subtle" />
    </div>

    {/* Collapsed description */}
    <div className="mt-4 flex items-center gap-2 text-font-subtle">
      <HiChevronUp aria-hidden size={12} />
      <span className="font-primary-light text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-20 flex items-center gap-2">
      <HiChevronDown aria-hidden size={14} className="text-icon-subtle" />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7 flex flex-col gap-2">
      <label
        htmlFor="testElem-token"
        className="flex items-center gap-4 font-primary-bold text-2xs text-font-subtle"
      >
        Personal Access Token
        <HiInformationCircle
          aria-hidden
          size={15}
          className="text-icon-subtle"
        />
      </label>
      <input
        id="testElem-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="rounded border-none bg-background-input p-3 font-primary-light text-2xs outline-2 placeholder:text-font-subtlest hover:bg-background-input-hovered focus-visible:bg-background-input-pressed"
      />
    </div>

    {/* Design URL */}
    <div className="mt-3 flex flex-col gap-2">
      <label
        htmlFor="testElem-url"
        className="flex items-center gap-4 font-primary-bold text-2xs text-font-subtle"
      >
        Design URL
        <HiInformationCircle
          aria-hidden
          size={15}
          className="text-icon-subtle"
        />
      </label>
      <input
        id="testElem-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="rounded border-none bg-background-input p-3 font-primary-light text-2xs outline-2 placeholder:text-font-subtlest hover:bg-background-input-hovered focus-visible:bg-background-input-pressed"
      />
    </div>

    {/* Actions */}
    <div className="mt-6 flex items-center justify-center gap-4">
      <Button type="button" className="px-4 font-primary-bold text-2xs">
        Awesome
      </Button>
      <Button type="button" className="px-4 font-primary-bold text-2xs">
        Prepare
      </Button>
    </div>

    {/* Recent Breakdowns */}
    <span className="mt-12 font-primary-bold text-xs">
      Recent Breakdowns
    </span>
  </div>
);
