import type { ReactNode } from "react";
import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * The frame's palette and type have no counterpart in the token layer, and the
 * brief allows this one file to stand alone, so the off-token values below are
 * written inline rather than added to `app.css` / `tailwind.config.js`.
 */
const buttonClassName =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] font-primary-bold text-[#8c8078]";

const inputClassName =
  "mt-3 w-full bg-[#272822] px-[19px] font-primary-bold placeholder:text-[#71726e]";

interface CollapsibleRowProps {
  children: ReactNode;
  iconSize: number;
  className?: string;
}

const CollapsibleRow = ({
  children,
  iconSize,
  className,
}: CollapsibleRowProps): JSX.Element => (
  <div className={cx("flex items-center gap-3", className)}>
    <FaChevronUp aria-hidden size={iconSize} className="shrink-0" />
    {children}
  </div>
);

interface FieldLabelProps {
  htmlFor: string;
  children: ReactNode;
  className?: string;
}

const FieldLabel = ({
  htmlFor,
  children,
  className,
}: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <label
      htmlFor={htmlFor}
      className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
    >
      {children}
    </label>
    <FaInfoCircle aria-hidden size={15} className="shrink-0 text-[#a4a4a3]" />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1c1c] px-5 pb-8 pt-5 font-primary text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px]">
        UI magician Agent
      </span>
      <FaCog aria-hidden size={16} className="shrink-0" />
    </div>

    <CollapsibleRow
      iconSize={10}
      className="mt-[34px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]"
    >
      From entire frame to a singl...
    </CollapsibleRow>

    <CollapsibleRow
      iconSize={12}
      className="mt-[76px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]"
    >
      Add New Design
    </CollapsibleRow>

    <FieldLabel htmlFor="test-card-token" className="mt-7">
      Personal Access Token
    </FieldLabel>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        inputClassName,
        "h-9 border border-[#a5adad] text-[11.5px] leading-[13.92px] text-[#737470]"
      )}
    />

    <FieldLabel htmlFor="test-card-url" className="mt-3">
      Design URL
    </FieldLabel>
    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className={cx(
        inputClassName,
        "h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e]"
      )}
    />

    <div className="ml-6 mt-6 flex gap-4">
      <button type="button" className={buttonClassName}>
        Awesome
      </button>
      <button type="button" className={buttonClassName}>
        Prepare
      </button>
    </div>

    <p className="mt-[48px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);
