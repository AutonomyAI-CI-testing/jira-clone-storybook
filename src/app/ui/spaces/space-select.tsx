import * as Select from "@app/components/select/select";
import cx from "classix";

/**
 * A select styled for this screen: `plain` reads as the search bar's own value
 * text, `boxed` is the bordered control the toolbar's filters use.
 */
export const SpaceSelect = ({
  label,
  value,
  options,
  onChange,
  variant = "plain",
  className,
}: SpaceSelectProps): JSX.Element => (
  <Select.Root value={value} onValueChange={onChange}>
    <Select.Trigger
      aria-label={label}
      className={cx(
        "group flex items-center justify-between gap-2 whitespace-nowrap",
        "!bg-transparent !px-0 !py-0 !text-base hover:!bg-transparent active:!bg-transparent",
        variant === "boxed" &&
          "rounded border border-border-bold !px-4 !py-3 outline outline-2 outline-transparent hover:outline-border-brand focus-visible:outline-border-brand",
        className
      )}
    >
      <Select.Value />
      <span className="text-icon-subtle duration-150 group-data-[state=open]:rotate-180">
        <Select.TriggerIcon />
      </span>
    </Select.Trigger>
    <Select.Content>
      <Select.Viewport>
        {options.map((option) => (
          <Select.Item key={option.value} value={option.value}>
            <Select.ItemIndicator />
            <Select.ItemText>{option.label}</Select.ItemText>
          </Select.Item>
        ))}
      </Select.Viewport>
    </Select.Content>
  </Select.Root>
);

export interface SpaceSelectOption {
  value: string;
  label: string;
}

interface SpaceSelectProps {
  /** The select's accessible name; the field's own label sits above it. */
  label: string;
  value: string;
  options: SpaceSelectOption[];
  onChange: (value: string) => void;
  variant?: "plain" | "boxed";
  className?: string;
}
