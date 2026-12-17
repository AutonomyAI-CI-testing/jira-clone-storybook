import cx from "classix";

// The frame's small type step (11.5px / 13.92px), shared by every label,
// field and button caption in the panel.
const TEXT_SM = "text-[11.5px] leading-[13.92px]";

/**
 * A reproduction of the "UI magician Agent" panel from the Figma frame.
 *
 * Smoke-test only: it is self-contained, takes no props and holds no state,
 * and it renders in a fixed 254x508 column. Its colours are the frame's own
 * hex values rather than the app's semantic tokens, because the palette has
 * no token equivalents; it is therefore not theme-aware.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary-bold"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <img
        src="/images/test-card-gear.png"
        alt="Settings"
        className="h-4 w-[14px]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <img
        src="/images/test-card-chevron-sm.png"
        alt=""
        className="h-[5px] w-2"
      />
      <span className={cx(TEXT_SM, "truncate text-[#8B9291]")}>
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <img src="/images/test-card-chevron.png" alt="" className="h-2 w-3" />
      <span className="text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-4">
      <span className={cx(TEXT_SM, "text-[#A4A4A3]")}>
        Personal Access Token
      </span>
      <img
        src="/images/test-card-info-token.png"
        alt="More information about the personal access token"
        className="size-[15px]"
      />
    </div>

    <div className="mt-[10px] flex h-[39px] items-center border border-[#A5ADAD] bg-[#272822] px-[21px]">
      <span className={cx(TEXT_SM, "truncate text-[#737470]")}>
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[10px] flex items-center gap-4">
      <span className={cx(TEXT_SM, "text-[#A3A3A2]")}>Design URL</span>
      <img
        src="/images/test-card-info-url.png"
        alt="More information about the design URL"
        className="size-[15px]"
      />
    </div>

    <div className="mt-[9px] flex h-[41px] items-center border-2 border-[#929291] bg-[#272822] px-[21px]">
      <span className={cx(TEXT_SM, "truncate text-[#71726E]")}>
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-5 flex justify-center gap-4">
      <ButtonShape label="Awesome" />
      <ButtonShape label="Prepare" />
    </div>

    <span className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

/**
 * The frame's two actions, drawn as static shapes: the panel takes no props,
 * so there is no behaviour to attach and nothing to click.
 */
const ButtonShape = ({ label }: ButtonShapeProps): JSX.Element => (
  <div
    className={cx(
      TEXT_SM,
      "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[#8C8078]"
    )}
  >
    {label}
  </div>
);

interface ButtonShapeProps {
  label: string;
}
