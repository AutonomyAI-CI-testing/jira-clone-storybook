import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "@app/components/button";

const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const URL_PLACEHOLDER = "https://www.figma.com/file/:";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface px-5 pb-5 pt-5 text-font"
  >
    <div className="flex items-start justify-between gap-2">
      <h2 className="font-primary-bold text-xs">UI magician Agent</h2>
      <FiSettings className="shrink-0 text-icon" size={16} aria-hidden />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FiChevronUp className="shrink-0 text-icon" size={12} aria-hidden />
      <span className="truncate font-primary-bold text-2xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <h3 className="mt-16 flex items-center gap-2 font-primary-bold text-xs">
      <FiChevronUp className="shrink-0 text-icon" size={14} aria-hidden />
      Add New Design
    </h3>

    <div className="mt-7 flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className="font-primary-bold text-2xs text-font-subtle"
      >
        Personal Access Token
      </label>
      <FiInfo className="shrink-0 text-icon" size={15} aria-hidden />
    </div>
    <input
      id="test-card-token"
      name="token"
      type="text"
      placeholder={TOKEN_PLACEHOLDER}
      className="mt-3 w-full rounded border border-border-bold bg-background-input px-3 py-2.5 text-2xs text-font placeholder:text-font-subtlest"
    />

    <div className="mt-3 flex items-center gap-2">
      <label
        htmlFor="test-card-url"
        className="font-primary-bold text-2xs text-font-subtle"
      >
        Design URL
      </label>
      <FiInfo className="shrink-0 text-icon" size={15} aria-hidden />
    </div>
    <input
      id="test-card-url"
      name="url"
      type="text"
      placeholder={URL_PLACEHOLDER}
      className="mt-3 w-full rounded border border-border-bold bg-background-input px-3 py-2.5 text-2xs text-font placeholder:text-font-subtlest"
    />

    <div className="mt-5 flex justify-center gap-4">
      <Button
        type="button"
        color="warning"
        className="h-[37px] w-[85px] text-2xs"
      >
        Awesome
      </Button>
      <Button
        type="button"
        color="warning"
        className="h-[37px] w-[85px] text-2xs"
      >
        Prepare
      </Button>
    </div>

    <h3 className="mt-12 font-primary-bold text-xs">Recent Breakdowns</h3>
  </div>
);
