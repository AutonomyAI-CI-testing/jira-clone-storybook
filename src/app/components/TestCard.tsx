import { Button } from "@app/components/button";

const ACTION_LABELS = ["Awesome", "Prepare"];

/**
 * Static rendering of the "UI magician Agent" panel from the attached Figma
 * frame. Self-contained: no props, no state, nothing wired up — the fields are
 * read-only and the buttons are inert, matching the frame.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface p-5 font-primary text-font"
  >
    {/* Panel header */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-font-subtle">
        UI magician Agent
      </span>
      <img
        src="/images/test-card/gear.png"
        alt=""
        width={14}
        height={16}
        className="h-4 w-[14px]"
      />
    </div>

    {/* Collapsed summary */}
    <div className="mt-4 flex items-center gap-2">
      <img
        src="/images/test-card/chevron-summary.png"
        alt=""
        width={8}
        height={5}
        className="h-[5px] w-2"
      />
      <span className="font-primary-bold text-xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[77px] flex items-center gap-2">
      <img
        src="/images/test-card/chevron-section.png"
        alt=""
        width={12}
        height={8}
        className="h-2 w-3"
      />
      <span className="font-primary-bold text-xs text-font-subtle">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-11">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-xs text-font-subtle"
        >
          Personal Access Token
        </label>
        <img
          src="/images/test-card/info-token.png"
          alt=""
          width={15}
          height={15}
          className="h-[15px] w-[15px]"
        />
      </div>
      <input
        id="test-card-token"
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full rounded-sm border border-border-bold bg-background-input px-5 font-primary-bold text-xs text-font placeholder:text-font-subtlest"
      />
    </div>

    {/* Design URL */}
    <div className="mt-3">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-xs text-font-subtle"
        >
          Design URL
        </label>
        <img
          src="/images/test-card/info-url.png"
          alt=""
          width={15}
          height={15}
          className="h-[15px] w-[15px]"
        />
      </div>
      <input
        id="test-card-url"
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-9 w-full rounded-sm border-2 border-border-bold bg-background-input px-5 font-primary-bold text-xs text-font placeholder:text-font-subtlest"
      />
    </div>

    {/* Actions */}
    <div className="mt-5 flex justify-end gap-4">
      {ACTION_LABELS.map((label) => (
        <Button
          key={label}
          color="warning"
          variant="contained"
          className="h-[37px] w-[85px] text-xs"
        >
          {label}
        </Button>
      ))}
    </div>

    {/* Recent Breakdowns */}
    <h3 className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </h3>
  </div>
);
