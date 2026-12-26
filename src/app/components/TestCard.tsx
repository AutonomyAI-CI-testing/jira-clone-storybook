import { MdInfoOutline, MdKeyboardArrowUp, MdSettings } from "react-icons/md";

import { Button } from "./button/button";

// Smoke-test component built from the "UI magician Agent" Figma frame.
// Self-contained and static on purpose: nothing is wired up, nothing takes props.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-raised p-5 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-xs text-font-subtle">
        UI magician Agent
      </h2>
      <MdSettings aria-hidden className="h-4 w-4 text-font-subtle" />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-2xs text-font-subtlest">
      <MdKeyboardArrowUp aria-hidden className="h-3 w-3" />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <MdKeyboardArrowUp aria-hidden className="h-3 w-3 text-font-subtle" />
      <h3 className="font-primary-bold text-xs text-font-subtle">
        Add New Design
      </h3>
    </div>

    <label className="mt-7 flex items-center gap-2 text-2xs text-font-subtle">
      Personal Access Token
      <MdInfoOutline aria-hidden className="h-4 w-4 text-font-subtlest" />
    </label>
    <div className="mt-2.5 flex h-10 w-full items-center rounded border border-border-bold bg-background-input px-3 text-2xs text-font-subtlest">
      figd_xxxxxxxxxxxxxxxxxx
    </div>

    <label className="mt-2.5 flex items-center gap-2 text-2xs text-font-subtle">
      Design URL
      <MdInfoOutline aria-hidden className="h-4 w-4 text-font-subtlest" />
    </label>
    <div className="mt-2.5 flex h-10 w-full items-center rounded border border-border-bold bg-background-input px-3 text-2xs text-font-subtlest">
      https://www.figma.com/file/:
    </div>

    <div className="mt-[18px] flex justify-center gap-4">
      <Button className="h-[37px] w-[87px] text-2xs">Awesome</Button>
      <Button className="h-[37px] w-[87px] text-2xs">Prepare</Button>
    </div>

    <h3 className="mt-[46px] font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </h3>
  </div>
);
