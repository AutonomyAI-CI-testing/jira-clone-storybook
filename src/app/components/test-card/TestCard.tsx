import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

import { Button } from "@app/components/button/button";

// Smoke test for the design-to-component path: a static reproduction of the
// "UI magician Agent" Figma panel. It takes no props and is wired to nothing,
// so the fields are read-only and the buttons have no handlers.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-sunken px-5 pt-5 pb-[62px] text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-sm">UI magician Agent</span>
      <IoSettingsOutline size={16} className="text-font-subtle" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <IoChevronUpOutline size={10} className="shrink-0 text-font-subtle" />
      <span className="truncate font-primary text-2xs text-font-subtle">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <IoChevronUpOutline size={12} className="shrink-0 text-font-subtle" />
      <span className="font-primary-bold text-sm">Add New Design</span>
    </div>

    <div className="mt-7 flex items-center gap-1.5">
      <label
        htmlFor="testElem-personal-access-token"
        className="font-primary text-2xs text-font-subtle"
      >
        Personal Access Token
      </label>
      <IoInformationCircleOutline size={15} className="text-font-subtlest" />
    </div>
    <input
      id="testElem-personal-access-token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-[36px] w-full rounded border border-border-bold bg-background-input px-3 text-2xs text-font placeholder:font-primary-light placeholder:text-2xs placeholder:text-font-subtlest"
    />

    <div className="mt-3 flex items-center gap-1.5">
      <label
        htmlFor="testElem-design-url"
        className="font-primary text-2xs text-font-subtle"
      >
        Design URL
      </label>
      <IoInformationCircleOutline size={15} className="text-font-subtlest" />
    </div>
    <input
      id="testElem-design-url"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-full rounded border-2 border-border-bold bg-background-input px-3 text-2xs text-font placeholder:font-primary-light placeholder:text-2xs placeholder:text-font-subtlest"
    />

    <div className="mt-[22px] flex items-center gap-[17px]">
      <Button className="h-[37px] w-[85px] p-0 text-2xs">Awesome</Button>
      <Button className="h-[37px] w-[85px] p-0 text-2xs">Prepare</Button>
    </div>

    <span className="mt-[47px] font-primary-bold text-sm">
      Recent Breakdowns
    </span>
  </div>
);
