import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * A static reproduction of the "UI magician Agent" Figma frame (254 x 508): a
 * header row, a collapsed row, the "Add New Design" section holding two
 * labelled fields and two buttons, and a "Recent Breakdowns" heading.
 *
 * Smoke-test artefact: it takes no props, holds no state and is not wired into
 * any route. The geometry follows the frame's own pixel offsets, and the
 * colours are the frame's literal values, because the frame's dark plugin
 * palette has no counterpart in the app's semantic tokens.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary"
  >
    {/* Top strip (Background.png in the frame). */}
    <div className="h-[9px] w-full bg-black/20" />

    <div className="mt-[11px] flex h-4 items-center justify-between px-5">
      <span className="font-primary-bold text-sm leading-none text-[#b5b5b5]">
        UI magician Agent
      </span>
      <IoSettingsOutline aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex h-[14px] items-center px-5">
      <IoChevronUp
        aria-hidden
        size={9}
        className="ml-[3px] mr-[9px] text-[#8b9291]"
      />
      <span className="truncate text-xs leading-none text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex h-4 items-center px-5">
      <IoChevronUp
        aria-hidden
        size={13}
        className="ml-[6px] mr-[5px] text-[#b2b2b1]"
      />
      <span className="font-primary-bold text-sm leading-none text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-[28px]"
      label="Personal Access Token"
      labelClassName="text-[#a4a4a3]"
      value="figd_xxxxxxxxxxxxxxxxxx"
      valueClassName="text-xs text-[#737470]"
      inputClassName="h-[36px] outline outline-2 outline-[#A5ADAD]"
    />

    <Field
      className="mt-[11px]"
      label="Design URL"
      labelClassName="text-[#a3a3a2]"
      value="https://www.figma.com/file/:"
      valueClassName="text-2xs text-[#71726e]"
      inputClassName="h-[37px] outline outline-2 outline-[#929291]"
    />

    <div className="ml-6 mt-[23px] flex gap-[17px]">
      <ActionButton>Awesome</ActionButton>
      <ActionButton>Prepare</ActionButton>
    </div>

    <p className="mt-[46px] px-5 font-primary-bold text-sm leading-none text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

/**
 * One labelled field of the frame: a label with an info glyph, above a boxed
 * value. The frame renders both fields at rest with placeholder text only, so
 * the box is presentational rather than an editable control.
 */
const Field = ({
  className,
  label,
  labelClassName,
  value,
  valueClassName,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className={cx("px-5", className)}>
    <div className="flex h-[14px] items-center gap-3">
      <span className={cx("text-xs leading-none", labelClassName)}>
        {label}
      </span>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className={labelClassName}
      />
    </div>
    <div
      className={cx(
        "mt-3 flex w-[211px] items-center bg-[#272822] px-[19px]",
        inputClassName
      )}
    >
      <span className={cx("leading-none", valueClassName)}>{value}</span>
    </div>
  </div>
);

interface FieldProps {
  className?: string;
  label: string;
  labelClassName: string;
  value: string;
  valueClassName: string;
  inputClassName: string;
}

const ActionButton = ({ children }: { children: string }): JSX.Element => (
  <button
    type="button"
    className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-xs leading-none text-[#8c8078]"
  >
    {children}
  </button>
);
