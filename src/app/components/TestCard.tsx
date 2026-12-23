import { MdInfoOutline, MdKeyboardArrowUp, MdSettings } from "react-icons/md";
import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col rounded-md border border-border bg-elevation-surface p-5 font-primary text-font"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs">UI magician Agent</span>
        <button
          type="button"
          aria-label="Open settings"
          className="flex cursor-pointer items-center justify-center rounded p-1 text-icon-subtle hover:bg-background-neutral-hovered active:bg-background-neutral-pressed"
        >
          <MdSettings size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <MdKeyboardArrowUp
          size={14}
          aria-hidden="true"
          className="shrink-0 text-icon-subtle"
        />
        <span className="truncate text-2xs text-font-subtle">
          From entire frame to a singl...
        </span>
      </div>

      <h2 className="mt-20 flex items-center gap-2 font-primary-bold text-xs">
        <MdKeyboardArrowUp
          size={16}
          aria-hidden="true"
          className="shrink-0 text-icon-subtle"
        />
        Add New Design
      </h2>

      <div className="mt-7 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="personal-access-token" className="text-2xs">
            Personal Access Token
          </label>
          <MdInfoOutline
            size={15}
            aria-hidden="true"
            className="shrink-0 text-icon-subtle"
          />
        </div>
        <input
          id="personal-access-token"
          name="personalAccessToken"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="h-9 w-full rounded border border-border-bold bg-background-input px-3 text-2xs placeholder:font-primary-light placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-3 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="design-url" className="text-2xs">
            Design URL
          </label>
          <MdInfoOutline
            size={15}
            aria-hidden="true"
            className="shrink-0 text-icon-subtle"
          />
        </div>
        <input
          id="design-url"
          name="designUrl"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="h-9 w-full rounded border border-border-bold bg-background-input px-3 text-2xs placeholder:font-primary-light placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-5 flex justify-center gap-4">
        <Button type="button" className="h-[37px] w-[85px] text-2xs">
          Awesome
        </Button>
        <Button type="button" className="h-[37px] w-[85px] text-2xs">
          Prepare
        </Button>
      </div>

      <span className="mt-12 font-primary-bold text-xs">Recent Breakdowns</span>
    </div>
  );
};
