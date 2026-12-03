import { BiChevronUp, BiInfoCircle } from "react-icons/bi";
import { IoSettingsOutline } from "react-icons/io5";
import { Button } from "@app/components/button/button";

const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxxx";
const URL_PLACEHOLDER = "https://www.figma.com/file/:";

const inputClassName =
  "mt-2 w-full rounded-md bg-background-input px-3 py-2 text-2xs text-font outline outline-2 outline-border-input placeholder:text-font-subtlest hover:bg-background-input-hovered focus-visible:bg-background-input-pressed";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col rounded-md bg-elevation-surface-sunken p-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <IoSettingsOutline
        size={16}
        className="shrink-0 text-icon-subtle"
        aria-hidden="true"
      />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <BiChevronUp
        size={12}
        className="shrink-0 text-icon-subtle"
        aria-hidden="true"
      />
      <span className="truncate font-primary-light text-2xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <BiChevronUp
        size={14}
        className="shrink-0 text-icon-subtle"
        aria-hidden="true"
      />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <label htmlFor="testElem-token" className="mt-10 flex items-center gap-2">
      <span className="text-2xs text-font-subtle">Personal Access Token</span>
      <BiInfoCircle
        size={15}
        className="shrink-0 text-icon-subtle"
        aria-hidden="true"
      />
    </label>
    <input
      id="testElem-token"
      name="testElem-token"
      type="text"
      placeholder={TOKEN_PLACEHOLDER}
      className={inputClassName}
    />

    <label htmlFor="testElem-url" className="mt-3 flex items-center gap-2">
      <span className="text-2xs text-font-subtle">Design URL</span>
      <BiInfoCircle
        size={15}
        className="shrink-0 text-icon-subtle"
        aria-hidden="true"
      />
    </label>
    <input
      id="testElem-url"
      name="testElem-url"
      type="text"
      placeholder={URL_PLACEHOLDER}
      className={inputClassName}
    />

    <div className="mt-5 flex gap-4">
      <Button className="flex-1 text-2xs">Awesome</Button>
      <Button className="flex-1 text-2xs">Prepare</Button>
    </div>

    <span className="mt-12 font-primary-bold text-xs">Recent Breakdowns</span>
  </div>
);
