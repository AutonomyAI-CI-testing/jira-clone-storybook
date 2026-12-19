import cx from "classix";
import { useId } from "react";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Reproduction of the Figma frame "Test Page - Simple (FOR TESTING)" (node 2:2):
 * the "UI magician Agent" settings panel.
 *
 * Self-contained: it takes no props and holds no state. The frame's palette
 * (#1c1d17 panel, #272822 fields, #843a17 actions) has no equivalent semantic
 * token in this design system, so the frame's own values are used directly.
 */

const LABEL_CLASS =
  "flex items-center gap-2 font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]";

const INPUT_CLASS =
  "h-9 w-full bg-[#272822] px-4 font-primary-bold text-[11.5px] leading-[14px] text-[#b5b5b5] outline-none placeholder:text-[#737470] focus-visible:outline focus-visible:outline-2 focus-visible:outline-border-brand";

const ACTION_CLASS =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]";

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  labelClassName?: string;
  inputClassName?: string;
}

const Field = ({
  id,
  label,
  placeholder,
  labelClassName,
  inputClassName,
}: FieldProps) => (
  <>
    <label htmlFor={id} className={cx(LABEL_CLASS, labelClassName)}>
      {label}
      <FaInfoCircle aria-hidden="true" className="h-[15px] w-[15px]" />
    </label>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(INPUT_CLASS, inputClassName)}
    />
  </>
);

export const TestCard = () => {
  const tokenFieldId = useId();
  const urlFieldId = useId();

  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1c1d17] px-5 pb-16 pt-5 font-primary"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Open settings"
          className="cursor-pointer text-[#b5b5b5]"
        >
          <FaCog aria-hidden="true" className="h-4 w-[14px]" />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <FaChevronUp
          aria-hidden="true"
          className="h-[5px] w-2 text-[#8b9291]"
        />
        <span className="truncate font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FaChevronUp aria-hidden="true" className="h-2 w-3 text-[#b2b2b1]" />
        <h3 className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      <Field
        id={tokenFieldId}
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        labelClassName="mt-7"
        inputClassName="border border-[#a5adad]"
      />

      <Field
        id={urlFieldId}
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        labelClassName="mt-[11px]"
        inputClassName="border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
      />

      <div className="mt-5 flex justify-center gap-4">
        <button type="button" className={ACTION_CLASS}>
          Awesome
        </button>
        <button type="button" className={ACTION_CLASS}>
          Prepare
        </button>
      </div>

      <h3 className="mt-12 font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};
