/**
 * TestCard — a one-off smoke-test card reproducing the "UI magician Agent"
 * Figma frame (see the task plan's Design References).
 *
 * Self-contained: no props, no state, no handlers. Its colours and sizes are
 * the literal values from the design's exported plates, not the app's theme
 * tokens, so it deliberately sits outside the design system.
 */
import { useId } from "react";

export const TestCard = (): JSX.Element => {
  const tokenId = useId();
  const designUrlId = useId();

  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[11.5px] leading-[13.92px] text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[13.5px] leading-[16.34px]">UI magician Agent</h2>
        <GearIcon className="h-4 w-[14px] shrink-0" />
      </div>

      <div className="mt-[18px] flex items-center gap-2 text-[#8b9291]">
        <ChevronUpIcon className="h-[5px] w-2 shrink-0" />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        <ChevronUpIcon className="h-2 w-3 shrink-0" />
        <h3>Add New Design</h3>
      </div>

      <div className="mt-[28px] flex items-center justify-between">
        <label htmlFor={tokenId} className="text-[#a4a4a3]">
          Personal Access Token
        </label>
        <InfoIcon className="h-[15px] w-[15px] shrink-0" />
      </div>

      <input
        id={tokenId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-3 flex items-center gap-[9px]">
        <label htmlFor={designUrlId} className="text-[#a3a3a2]">
          Design URL
        </label>
        <InfoIcon className="h-[15px] w-[15px] shrink-0" />
      </div>

      <input
        id={designUrlId}
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] ml-6 flex gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] shrink-0 rounded-[4px] bg-[#843A17] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] shrink-0 rounded-[4px] bg-[#843A17] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h3 className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const GEAR_TEETH_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
    {GEAR_TEETH_ANGLES.map((angle) => (
      <rect
        key={angle}
        x="7.1"
        y="0.7"
        width="1.8"
        height="2.6"
        rx="0.6"
        fill="currentColor"
        transform={`rotate(${angle} 8 8)`}
      />
    ))}
    <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 12 8" className={className} fill="none" aria-hidden="true">
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg viewBox="0 0 15 15" className={className} fill="none" aria-hidden="true">
    <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M7.5 6.9v3.9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.4" r="0.9" fill="currentColor" />
  </svg>
);

interface IconProps {
  className?: string;
}
