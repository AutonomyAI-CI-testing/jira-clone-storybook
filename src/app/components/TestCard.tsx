import cx from "classix";
import { Button } from "@app/components/button/button";

const GEAR_ICON = "/images/test-card/gear.png";
const CHEVRON_SUMMARY_ICON = "/images/test-card/chevron-summary.png";
const CHEVRON_SECTION_ICON = "/images/test-card/chevron-section.png";
const INFO_TOKEN_ICON = "/images/test-card/info-token.png";
const INFO_URL_ICON = "/images/test-card/info-url.png";

const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const URL_PLACEHOLDER = "https://www.figma.com/file/:";

/**
 * Static card transcribed from the "UI magician Agent" Figma frame.
 * Self-contained by design: it takes no props, holds no state and wires
 * nothing up. The `dark` class on the root scopes the repo's dark token set
 * to the card, so every colour below still resolves through a semantic token.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark flex w-[254px] flex-col bg-elevation-surface px-5 py-5 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <img src={GEAR_ICON} alt="" className="h-4 w-3.5" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <img src={CHEVRON_SUMMARY_ICON} alt="" className="h-[5px] w-2" />
      <span className="text-xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <img src={CHEVRON_SECTION_ICON} alt="" className="h-2 w-3" />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <TestCardField
      className="mt-7"
      id="test-card-personal-access-token"
      label="Personal Access Token"
      iconSrc={INFO_TOKEN_ICON}
      placeholder={TOKEN_PLACEHOLDER}
    />
    <TestCardField
      className="mt-3"
      id="test-card-design-url"
      label="Design URL"
      iconSrc={INFO_URL_ICON}
      placeholder={URL_PLACEHOLDER}
    />

    <div className="mt-[22px] flex justify-between">
      <Button type="button" color="warning" className="w-[85px]">
        Awesome
      </Button>
      <Button type="button" color="warning" className="w-[85px]">
        Prepare
      </Button>
    </div>

    <span className="mt-12 font-primary-bold text-xs">Recent Breakdowns</span>
  </div>
);

const TestCardField = ({
  className,
  id,
  label,
  iconSrc,
  placeholder,
}: TestCardFieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-xs text-font-subtle">
        {label}
      </label>
      <img src={iconSrc} alt="" className="h-[15px] w-[15px]" />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-3 w-full rounded border border-border-bold bg-background-input px-3 py-2 text-xs text-font",
        "placeholder:text-xs placeholder:text-font-subtlest"
      )}
    />
  </div>
);

interface TestCardFieldProps {
  className?: string;
  id: string;
  label: string;
  iconSrc: string;
  placeholder: string;
}
