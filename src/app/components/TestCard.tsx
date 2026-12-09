import cx from "classix";
import { Button } from "@app/components/button";

const ICON_DIR = "/images/test-card";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface px-5 pb-6 pt-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <img
        src={`${ICON_DIR}/gear.png`}
        alt="Settings"
        className="h-4 w-[14px]"
      />
    </div>

    <ChevronRow
      icon={`${ICON_DIR}/chevron-collapsed.png`}
      iconAlt="Collapse"
      className="mt-[18px]"
    >
      From entire frame to a singl...
    </ChevronRow>

    <ChevronRow
      icon={`${ICON_DIR}/chevron-section.png`}
      iconAlt="Collapse"
      className="mt-[76px]"
    >
      Add New Design
    </ChevronRow>

    <Field
      className="mt-7"
      label="Personal Access Token"
      infoIcon={`${ICON_DIR}/info-token.png`}
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />

    <Field
      className="mt-3"
      label="Design URL"
      infoIcon={`${ICON_DIR}/info-url.png`}
      placeholder="https://www.figma.com/file/:"
    />

    <div className="mt-6 flex gap-4 pl-6">
      <Button color="warning" className="h-[37px] w-[85px]">
        Awesome
      </Button>
      <Button color="warning" className="h-[37px] w-[85px]">
        Prepare
      </Button>
    </div>

    <span className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </span>
  </div>
);

const ChevronRow = ({
  icon,
  iconAlt,
  className,
  children,
}: ChevronRowProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <img src={icon} alt={iconAlt} className="shrink-0" />
    <span className="font-primary-bold text-xs text-font-subtle">
      {children}
    </span>
  </div>
);

const Field = ({
  className,
  label,
  infoIcon,
  placeholder,
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-2">
      <span className="font-primary-bold text-xs text-font-subtle">
        {label}
      </span>
      <img src={infoIcon} alt="More information" className="shrink-0" />
    </div>
    <input
      readOnly
      aria-label={label}
      placeholder={placeholder}
      className="mt-3 h-9 w-full rounded border border-border bg-background-input px-3 text-xs text-font placeholder:text-font-subtlest"
    />
  </div>
);

interface ChevronRowProps {
  icon: string;
  iconAlt: string;
  className?: string;
  children: React.ReactNode;
}

interface FieldProps {
  className?: string;
  label: string;
  infoIcon: string;
  placeholder: string;
}
