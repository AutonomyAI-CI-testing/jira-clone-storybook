import { ChangeEvent } from "react";
import cx from "classix";
import { formatPrice } from "@domain/space/space";
import { PriceRange as PriceRangeValue } from "./spaces.filters";

const TICK_COUNT = 8;

/**
 * A two-thumb price range built from two native range inputs laid over one
 * rail, so both thumbs are keyboard-operable without another dependency.
 */
export const PriceRange = ({
  bounds,
  value,
  onChange,
  label,
}: PriceRangeProps): JSX.Element => {
  const span = bounds.max - bounds.min || 1;
  const step = Math.max(1, Math.round(span / 100));
  const percentOf = (price: number): number =>
    Math.min(100, Math.max(0, ((price - bounds.min) / span) * 100));
  const lowPercent = percentOf(value.min);
  const highPercent = percentOf(value.max);

  const handleMinChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const next = Number(event.target.value);
    onChange({ min: Math.min(next, value.max), max: value.max });
  };

  const handleMaxChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const next = Number(event.target.value);
    onChange({ min: value.min, max: Math.max(next, value.min) });
  };

  const valueClass =
    "absolute bottom-0 -translate-x-1/2 whitespace-nowrap border-b-2 border-b-font pb-0.5 font-primary-bold text-2xs text-font";

  const thumbClass = cx(
    "pointer-events-none absolute inset-0 h-4 w-full appearance-none bg-transparent",
    "[&::-webkit-slider-runnable-track]:h-4 [&::-webkit-slider-runnable-track]:bg-transparent",
    "[&::-moz-range-track]:h-4 [&::-moz-range-track]:bg-transparent",
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4",
    "[&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full",
    "[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-font [&::-webkit-slider-thumb]:bg-elevation-surface [&::-webkit-slider-thumb]:shadow-xs",
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4",
    "[&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2",
    "[&::-moz-range-thumb]:border-font [&::-moz-range-thumb]:bg-elevation-surface [&::-moz-range-thumb]:shadow-xs"
  );

  return (
    <div className="w-full">
      <div className="relative h-5">
        <span className={valueClass} style={{ left: `${lowPercent}%` }}>
          {formatPrice(value.min)}
        </span>
        <span className={valueClass} style={{ left: `${highPercent}%` }}>
          {formatPrice(value.max)}
        </span>
      </div>
      <div className="relative mt-2 h-4">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-background-neutral" />
        {Array.from({ length: TICK_COUNT }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-background-neutral-pressed"
            style={{ left: `${((index + 1) / (TICK_COUNT + 1)) * 100}%` }}
          />
        ))}
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-background-brand-bold"
          style={{ left: `${lowPercent}%`, right: `${100 - highPercent}%` }}
        />
        <input
          type="range"
          aria-label={`${label} minimum`}
          min={bounds.min}
          max={bounds.max}
          step={step}
          value={value.min}
          onChange={handleMinChange}
          className={thumbClass}
        />
        <input
          type="range"
          aria-label={`${label} maximum`}
          min={bounds.min}
          max={bounds.max}
          step={step}
          value={value.max}
          onChange={handleMaxChange}
          className={thumbClass}
        />
      </div>
    </div>
  );
};

interface PriceRangeProps {
  /** The prices the two thumbs can reach. */
  bounds: PriceRangeValue;
  value: PriceRangeValue;
  onChange: (value: PriceRangeValue) => void;
  /** Names the control for assistive technology, e.g. "Price". */
  label: string;
}
