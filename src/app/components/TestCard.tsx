import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { Button } from "@app/components/button";

const fieldClass =
  "border border-border-bold bg-background-input px-3 py-2 text-xs text-font-subtlest";

const labelRowClass = "flex items-center gap-3 text-xs text-font-subtle";

const sectionHeadingClass =
  "flex items-center gap-2 font-primary-bold text-sm text-font";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "flex w-[254px] flex-col bg-elevation-surface p-5",
      "font-primary text-font"
    )}
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-sm text-font">UI magician Agent</h2>
      <Button
        color="neutral"
        variant="text"
        aria-label="Open settings"
        className="rounded-full"
      >
        <IoSettingsOutline size={16} />
      </Button>
    </div>

    <div className="mt-16 flex items-center gap-2 text-xs text-font-subtle">
      <IoChevronUp size={12} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className={cx("mt-7", sectionHeadingClass)}>
      <IoChevronUp size={12} />
      <span>Add New Design</span>
    </div>

    <div className={cx("mt-7", labelRowClass)}>
      <span>Personal Access Token</span>
      <IoInformationCircleOutline size={15} />
    </div>
    <div className={cx("mt-3", fieldClass)}>figd_xxxxxxxxxxxxxxxxxx</div>

    <div className={cx("mt-3", labelRowClass)}>
      <span>Design URL</span>
      <IoInformationCircleOutline size={15} />
    </div>
    <div className={cx("mt-3", fieldClass)}>https://www.figma.com/file/:</div>

    <div className="mt-5 flex gap-4">
      <Button className="w-[85px] text-xs">Awesome</Button>
      <Button className="w-[85px] text-xs">Prepare</Button>
    </div>

    <h2 className="mt-11 font-primary-bold text-sm text-font">
      Recent Breakdowns
    </h2>
  </div>
);
