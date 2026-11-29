import { cloneElement, useId, useState } from "react";
import cx from "classix";
import { twMerge } from "tailwind-merge";

export const Tooltip = ({
  title,
  show = true,
  className = "",
  children,
}: TooltipProps): JSX.Element => {
  // Hover and focus are tracked apart: a tooltip opened by keyboard focus must stay
  // open when the pointer happens to pass over the trigger on its way somewhere else.
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const tooltipId = useId();

  const isVisible = isHovered || isFocused;

  const showTooltip = () => setIsHovered(true);
  const hideTooltip = () => setIsHovered(false);
  const showTooltipOnFocus = () => setIsFocused(true);
  const hideTooltipOnFocus = () => setIsFocused(false);

  if (!show) return children;

  // The bubble is a `role="tooltip"`, so whatever it describes has to point at it
  // while it is on screen - assistive tech never reads it otherwise.
  const describedBy = (children.props as { "aria-describedby"?: string })[
    "aria-describedby"
  ];

  return (
    // Don't know why h-fit (and other h-*) doesn't work here
    <div className="relative w-fit" style={{ height: "fit-content" }}>
      <div
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltipOnFocus}
        onBlur={hideTooltipOnFocus}
      >
        {cloneElement(children, {
          "aria-describedby": isVisible
            ? cx(describedBy, tooltipId)
            : describedBy,
        })}
      </div>
      <div
        id={tooltipId}
        role="tooltip"
        className={cx(
          "absolute left-1/2 top-full z-50 mt-1.5 -translate-x-1/2 transform justify-center break-words",
          isVisible ? "flex" : "hidden"
        )}
      >
        <div
          className={twMerge(
            "w-fit whitespace-nowrap rounded bg-font px-1.5 py-0.5 text-2xs text-font-inverse",
            className
          )}
        >
          {title}
        </div>
      </div>
    </div>
  );
};

interface TooltipProps {
  title: string;
  show?: boolean;
  className?: string;
  children: JSX.Element;
}
