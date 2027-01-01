import { HiChevronUp } from "react-icons/hi";
import { IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";
import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-elevation-surface-sunken p-5 font-primary text-font"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-primary-bold text-xs">UI magician Agent</h1>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-6 w-6 items-center justify-center rounded text-font-subtle hover:bg-background-neutral hover:text-font"
        >
          <IoSettingsOutline aria-hidden className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <HiChevronUp
          aria-hidden
          className="h-3 w-3 shrink-0 text-font-subtle"
        />
        <span className="truncate font-primary-light text-xs text-font-subtle">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-16 flex items-center gap-3">
        <HiChevronUp aria-hidden className="h-4 w-4 shrink-0" />
        <h2 className="font-primary-bold text-xs">Add New Design</h2>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testElem-token"
            className="font-primary-light text-xs text-font-subtle"
          >
            Personal Access Token
          </label>
          <IoInformationCircleOutline
            aria-hidden
            className="h-4 w-4 text-font-subtlest"
          />
        </div>
        <input
          id="testElem-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-2 h-9 w-full rounded border border-border-input bg-background-input px-2 font-primary-light text-xs text-font placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-2">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testElem-url"
            className="font-primary-light text-xs text-font-subtle"
          >
            Design URL
          </label>
          <IoInformationCircleOutline
            aria-hidden
            className="h-4 w-4 text-font-subtlest"
          />
        </div>
        <input
          id="testElem-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-2 h-9 w-full rounded border-2 border-border-bold bg-background-input px-2 font-primary-light text-xs text-font placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-6 flex gap-4">
        <Button
          type="button"
          color="warning"
          className="h-9 w-[85px] font-primary-bold text-xs"
        >
          Awesome
        </Button>
        <Button
          type="button"
          color="warning"
          className="h-9 w-[85px] font-primary-bold text-xs"
        >
          Prepare
        </Button>
      </div>

      <h2 className="mt-12 font-primary-bold text-xs">Recent Breakdowns</h2>
    </div>
  );
};
