import { MdKeyboardArrowUp, MdSettings } from "react-icons/md";
import { IoInformationCircleOutline } from "react-icons/io5";
import { Button } from "@app/components/button/button";

/**
 * Static reproduction of the "UI magician Agent" panel from the Test Page Figma
 * frame. Self-contained smoke-test component: no props, no state, no handlers —
 * the inputs and buttons are markup only, as in the frame.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface p-5 font-primary text-font"
  >
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs">UI magician Agent</span>
      <MdSettings aria-hidden className="shrink-0 text-base text-icon-subtle" />
    </div>

    <div className="mt-4 flex items-center gap-2 text-font-subtlest">
      <MdKeyboardArrowUp aria-hidden className="shrink-0 text-base" />
      <span className="text-2xs">From entire frame to a singl...</span>
    </div>

    <div className="mt-[68px] flex items-center gap-2">
      <MdKeyboardArrowUp aria-hidden className="shrink-0 text-lg" />
      <span className="text-xs">Add New Design</span>
    </div>

    <div className="mt-6">
      <label
        htmlFor="testElem-personal-access-token"
        className="flex items-center gap-1.5 text-2xs text-font-subtlest"
      >
        Personal Access Token
        <IoInformationCircleOutline
          aria-hidden
          className="shrink-0 text-sm"
        />
      </label>
      <input
        id="testElem-personal-access-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2 h-9 w-full rounded border-none bg-background-input px-3 text-2xs text-font-subtlest outline outline-2 outline-border-input placeholder:text-font-subtlest"
      />
    </div>

    <div className="mt-3">
      <label
        htmlFor="testElem-design-url"
        className="flex items-center gap-1.5 text-2xs text-font-subtlest"
      >
        Design URL
        <IoInformationCircleOutline
          aria-hidden
          className="shrink-0 text-sm"
        />
      </label>
      <input
        id="testElem-design-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-2 h-9 w-full rounded border-none bg-background-input px-3 text-2xs text-font-subtlest outline outline-2 outline-border-input placeholder:text-font-subtlest"
      />
    </div>

    <div className="mt-6 flex gap-4">
      <Button type="button" className="flex-1">
        Awesome
      </Button>
      <Button type="button" className="flex-1">
        Prepare
      </Button>
    </div>

    <h2 className="mt-10 text-xs text-font-subtle">Recent Breakdowns</h2>
  </div>
);
