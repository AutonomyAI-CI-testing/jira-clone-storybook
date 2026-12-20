import { HiOutlineChevronUp, HiOutlineCog, HiOutlineInformationCircle } from "react-icons/hi";

import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-sunken p-5 text-font-subtle"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-xs">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className="flex cursor-pointer items-center justify-center rounded p-1 text-font-subtlest hover:text-font active:text-font"
      >
        <HiOutlineCog size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-2 text-font-subtlest">
      <HiOutlineChevronUp size={10} aria-hidden="true" className="shrink-0" />
      <span className="truncate font-primary-light text-2xs">From entire frame to a singl...</span>
    </div>

    <h3 className="mt-20 flex items-center gap-2">
      <HiOutlineChevronUp size={12} aria-hidden="true" className="shrink-0 text-font-subtlest" />
      <span className="font-primary-bold text-xs text-font-subtle">Add New Design</span>
    </h3>

    <div className="mt-10">
      <div className="flex items-center gap-2">
        <label htmlFor="personal-access-token" className="font-primary-bold text-2xs">
          Personal Access Token
        </label>
        <HiOutlineInformationCircle
          size={15}
          aria-hidden="true"
          className="shrink-0 text-font-subtlest"
        />
      </div>
      <input
        id="personal-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2 h-9 w-full rounded border-none bg-background-input px-2 font-primary-light text-2xs text-font outline outline-2 outline-border-input placeholder:font-primary-light placeholder:text-2xs placeholder:text-font-subtlest focus:outline-border-brand"
      />
    </div>

    <div className="mt-6">
      <div className="flex items-center gap-2">
        <label htmlFor="design-url" className="font-primary-bold text-2xs">
          Design URL
        </label>
        <HiOutlineInformationCircle
          size={15}
          aria-hidden="true"
          className="shrink-0 text-font-subtlest"
        />
      </div>
      <input
        id="design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-2 h-9 w-full rounded border-none bg-background-input px-2 font-primary-light text-2xs text-font outline outline-2 outline-border-input placeholder:font-primary-light placeholder:text-2xs placeholder:text-font-subtlest focus:outline-border-brand"
      />
    </div>

    <div className="mt-6 flex justify-end gap-4">
      <Button type="button" className="h-9 min-w-[85px] font-primary text-xs">
        Awesome
      </Button>
      <Button type="button" className="h-9 min-w-[85px] font-primary text-xs">
        Prepare
      </Button>
    </div>

    <h3 className="mt-12 font-primary-bold text-xs">Recent Breakdowns</h3>
  </div>
);
