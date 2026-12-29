import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings3Line,
} from "react-icons/ri";
import { Button } from "@app/components/button/button";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col rounded bg-elevation-surface-raised p-5 text-font shadow-sm"
  >
    <div className="flex items-center justify-between gap-2">
      <h2 className="truncate font-primary-bold text-xs">UI magician Agent</h2>
      <RiSettings3Line
        aria-hidden="true"
        size={16}
        className="shrink-0 text-icon-subtle"
      />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <RiArrowUpSLine
        aria-hidden="true"
        size={14}
        className="shrink-0 text-icon-subtle"
      />
      <span className="truncate font-primary text-2xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <RiArrowUpSLine
        aria-hidden="true"
        size={16}
        className="shrink-0 text-icon-subtle"
      />
      <h3 className="font-primary-bold text-xs">Add New Design</h3>
    </div>

    <label className="mt-7 flex flex-col">
      <span className="flex items-center justify-between gap-2">
        <span className="font-primary-bold text-2xs text-font-subtle">
          Personal Access Token
        </span>
        <RiInformationLine
          aria-hidden="true"
          size={15}
          className="shrink-0 text-icon-subtle"
        />
      </span>
      <input
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 rounded border border-border-input bg-background-input px-4 font-primary text-2xs text-font placeholder:text-font-subtlest"
      />
    </label>

    <label className="mt-3 flex flex-col">
      <span className="flex items-center justify-between gap-2">
        <span className="font-primary-bold text-2xs text-font-subtle">
          Design URL
        </span>
        <RiInformationLine
          aria-hidden="true"
          size={15}
          className="shrink-0 text-icon-subtle"
        />
      </span>
      <input
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-9 rounded border border-border-input bg-background-input px-4 font-primary text-2xs text-font placeholder:text-font-subtlest"
      />
    </label>

    <div className="mt-6 flex justify-center gap-4">
      <Button type="button" className="w-[85px] text-2xs">
        Awesome
      </Button>
      <Button type="button" className="w-[85px] text-2xs">
        Prepare
      </Button>
    </div>

    <h3 className="mt-12 font-primary-bold text-xs">Recent Breakdowns</h3>
  </div>
);
