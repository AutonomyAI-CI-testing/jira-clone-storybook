import { AiOutlineInfoCircle, AiOutlineSetting } from "react-icons/ai";
import { HiChevronUp } from "react-icons/hi";
import { Button } from "@app/components/button/button";

const FIELDS = [
  { label: "Personal Access Token", placeholder: "figd_xxxxxxxxxxxxxxxxxx" },
  { label: "Design URL", placeholder: "https://www.figma.com/file/:" },
];

const ACTIONS = ["Awesome", "Prepare"];

/**
 * Static, prop-less reproduction of the "UI magician Agent" panel from the
 * attached Figma frame (254x508). Nothing here is interactive: the fields are
 * presentational and the buttons have no behaviour, matching the design.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-elevation-surface text-font"
  >
    <div className="h-[9px] w-full bg-black" />

    <div className="flex flex-1 flex-col px-5 pt-3">
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-xs">UI magician Agent</span>
        <AiOutlineSetting aria-hidden className="shrink-0 text-font-subtle" size={16} />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <HiChevronUp aria-hidden className="shrink-0 text-font-subtlest" size={12} />
        <span className="min-w-0 truncate font-primary-bold text-2xs text-font-subtlest">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-2">
        <HiChevronUp aria-hidden className="shrink-0" size={14} />
        <span className="font-primary-bold text-xs">Add New Design</span>
      </div>

      <div className="mt-7 space-y-3">
        {FIELDS.map(({ label, placeholder }) => (
          <div key={label}>
            <div className="flex items-center gap-2">
              <span className="font-primary-bold text-2xs text-font-subtle">{label}</span>
              <AiOutlineInfoCircle
                aria-hidden
                className="shrink-0 text-font-subtle"
                size={15}
              />
            </div>
            <div className="mt-3 flex h-9 w-full items-center bg-background-input pl-5 outline outline-2 outline-border-bold">
              <span className="min-w-0 truncate font-primary-bold text-2xs text-font-subtlest">
                {placeholder}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-4">
        {ACTIONS.map((label) => (
          <Button
            key={label}
            type="button"
            variant="contained"
            color="neutral"
            className="h-[37px] w-[85px] text-2xs"
          >
            {label}
          </Button>
        ))}
      </div>

      <p className="mt-12 font-primary-bold text-xs">Recent Breakdowns</p>
    </div>
  </div>
);
