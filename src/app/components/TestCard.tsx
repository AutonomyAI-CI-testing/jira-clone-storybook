import { useId } from "react";
import {
  HiChevronUp,
  HiOutlineCog6Tooth,
  HiOutlineInformationCircle,
} from "react-icons/hi2";

/**
 * A self-contained drawing of the "UI magician Agent" Figma frame.
 *
 * Smoke-test component: it takes no props, holds no state and drives nothing.
 * The colours, spacing and type below are the frame's own literal values, not
 * this app's semantic tokens, so the card deliberately ignores the app themes.
 */
export const TestCard = (): JSX.Element => {
  const tokenFieldId = useId();
  const urlFieldId = useId();

  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] font-[Inter,sans-serif] text-[13.5px] font-semibold leading-[16.34px] text-[#B5B5B5]"
    >
      {/* Top strip */}
      <div className="h-[9px] w-full shrink-0 bg-white/5" />

      <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <span>UI magician Agent</span>
          <HiOutlineCog6Tooth
            size={16}
            className="text-[#B5B5B5]"
            aria-hidden="true"
          />
        </div>

        {/* Collapsible row */}
        <div className="mt-4 flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#8B9291]">
          <HiChevronUp size={14} aria-hidden="true" />
          <span className="truncate">From entire frame to a singl...</span>
        </div>

        {/* Section header */}
        <div className="mt-20 flex items-center gap-2">
          <HiChevronUp size={16} aria-hidden="true" />
          <span className="text-[#B2B2B1]">Add New Design</span>
        </div>

        {/* Personal Access Token */}
        <div className="mt-6 flex flex-col gap-2.5">
          <FieldLabel htmlFor={tokenFieldId}>Personal Access Token</FieldLabel>
          <input
            id={tokenFieldId}
            name="personalAccessToken"
            placeholder="figd_xxxxxxxxxxxxxxxxxx"
            className="h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-2.5 text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
          />
        </div>

        {/* Design URL */}
        <div className="mt-3 flex flex-col gap-2.5">
          <FieldLabel htmlFor={urlFieldId}>Design URL</FieldLabel>
          <input
            id={urlFieldId}
            name="designUrl"
            placeholder="https://www.figma.com/file/:"
            className="h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-2.5 text-[10.5px] leading-[12.71px] text-[#71726E] placeholder:text-[#71726E]"
          />
        </div>

        {/* Actions */}
        <div className="mt-6 flex justify-center gap-4">
          <ActionButton label="Awesome" />
          <ActionButton label="Prepare" />
        </div>

        {/* Recent Breakdowns */}
        <span className="mt-12 text-[#B0B0B0]">Recent Breakdowns</span>
      </div>
    </div>
  );
};

const FieldLabel = ({ htmlFor, children }: FieldLabelProps): JSX.Element => (
  <label
    htmlFor={htmlFor}
    className="flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#A4A4A3]"
  >
    {children}
    <HiOutlineInformationCircle size={15} aria-hidden="true" />
  </label>
);

const ActionButton = ({ label }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
  >
    {label}
  </button>
);

interface FieldLabelProps {
  htmlFor: string;
  children: string;
}

interface ActionButtonProps {
  label: string;
}
