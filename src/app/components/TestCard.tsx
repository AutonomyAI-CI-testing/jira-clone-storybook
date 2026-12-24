import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";
import { Button } from "@app/components/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark flex min-h-[508px] w-[254px] flex-col bg-elevation-surface-sunken px-5 py-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <HiOutlineCog
        aria-hidden="true"
        size={16}
        className="shrink-0 text-icon"
      />
    </div>

    <div className="mt-3 flex items-center gap-3">
      <HiOutlineChevronUp
        aria-hidden="true"
        size={12}
        className="shrink-0 text-icon-subtle"
      />
      <span className="truncate font-primary-bold text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-16 flex items-center gap-2">
      <HiOutlineChevronUp
        aria-hidden="true"
        size={14}
        className="shrink-0 text-icon"
      />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <div className="mt-6">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-2xs text-font-subtle"
        >
          Personal Access Token
        </label>
        <HiOutlineInformationCircle
          aria-hidden="true"
          size={14}
          className="shrink-0 text-icon-subtle"
        />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2 h-9 w-full bg-background-input px-2 font-primary-bold text-2xs text-font outline outline-2 outline-border-bold placeholder:text-font-subtlest"
      />
    </div>

    <div className="mt-6">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-2xs text-font-subtle"
        >
          Design URL
        </label>
        <HiOutlineInformationCircle
          aria-hidden="true"
          size={14}
          className="shrink-0 text-icon-subtle"
        />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-2 h-9 w-full bg-background-input px-2 font-primary-bold text-2xs text-font outline outline-2 outline-border-bold placeholder:text-font-subtlest"
      />
    </div>

    <div className="mt-6 flex gap-4">
      <Button className="flex-1">Awesome</Button>
      <Button className="flex-1">Prepare</Button>
    </div>

    <p className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </p>
  </div>
);

export default TestCard;
