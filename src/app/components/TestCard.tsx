import cx from "classix";

/**
 * A static reproduction of the "UI magician Agent" Figma frame: a dark settings
 * panel with a title row, two labelled fields and two actions.
 *
 * It is intentionally self-contained — it takes no props and holds no state.
 * The panel is a bespoke dark surface with no equivalent in the app's semantic
 * theme tokens, so the frame's own values are written as arbitrary Tailwind
 * classes. Nothing here is interactive, so the fields and buttons are plain
 * markup rather than dead controls.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[13.5px] leading-[16px] text-[#B5B5B5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <img
        src="/images/test-card/settings.png"
        alt="Settings"
        className="h-4 w-[14px]"
      />
    </div>

    <div className="mt-4 flex items-center gap-2 text-[11.5px] leading-[14px] text-[#8B9291]">
      <img src="/images/test-card/chevron-sm.png" alt="" className="h-[5px] w-2" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-16 flex items-center gap-2 text-[13.5px] leading-[16px] text-[#B2B2B1]">
      <img src="/images/test-card/chevron.png" alt="" className="h-2 w-3" />
      <span>Add New Design</span>
    </div>

    <FieldLabel
      label="Personal Access Token"
      infoIcon="/images/test-card/info-token.png"
      className="mt-7"
    />
    <StaticField
      value="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-2.5 h-9 border border-[#A5ADAD] pl-5 text-[11.5px] leading-[14px] text-[#737470]"
    />

    <FieldLabel
      label="Design URL"
      infoIcon="/images/test-card/info-url.png"
      className="mt-2.5"
    />
    <StaticField
      value="https://www.figma.com/file/:"
      className="mt-2 h-[37px] border-2 border-[#929291] pl-5 text-[10.5px] leading-[13px] text-[#71726E]"
    />

    <div className="mt-5 flex gap-[17px]">
      {ACTIONS.map((action) => (
        <span
          key={action}
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]"
        >
          {action}
        </span>
      ))}
    </div>

    <span className="mt-[45px]">Recent Breakdowns</span>
  </div>
);

const ACTIONS = ["Awesome", "Prepare"];

const FieldLabel = ({ label, infoIcon, className }: FieldLabelProps) => (
  <div
    className={cx(
      "flex items-center gap-2 text-[11.5px] leading-[14px] text-[#A4A4A3]",
      className,
    )}
  >
    <span>{label}</span>
    <img
      src={infoIcon}
      alt={`More information about ${label}`}
      className="h-[15px] w-[15px]"
    />
  </div>
);

const StaticField = ({ value, className }: StaticFieldProps) => (
  <div className={cx("flex items-center bg-[#272822]", className)}>{value}</div>
);

interface FieldLabelProps {
  label: string;
  infoIcon: string;
  className?: string;
}

interface StaticFieldProps {
  value: string;
  className?: string;
}
