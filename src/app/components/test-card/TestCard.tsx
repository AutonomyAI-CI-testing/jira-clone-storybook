import cx from "classix";
import type { ReactNode } from "react";
import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma frame
 * attached to this task. It takes no props and holds no state: it exists so the
 * design can be rendered once and looked at.
 *
 * Nothing in it is interactive on purpose. The fields and the two buttons are
 * styled boxes rather than controls, because there is no behaviour behind them
 * and a dead control would be worse than an honest picture of one.
 *
 * Colours are the frame's own values rather than this repo's semantic tokens:
 * the design's black panel and burnt-orange buttons have no counterpart in the
 * token vocabulary, and matching the design is the whole point of the render.
 * Type uses the repo's CircularStd families, since the design system allows no
 * other family and the design's own Inter is not shipped here.
 */
export const TestCard = (): JSX.Element => (
  <div id="testElem">
    <div className="flex h-[508px] w-[254px] flex-col bg-[#000000] p-5 font-primary">
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-xs text-[#b5b5b5]">
          UI magician Agent
        </span>
        <HiOutlineCog size={16} className="text-[#b5b5b5]" aria-hidden />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <HiOutlineChevronUp
          size={10}
          className="shrink-0 text-[#8b9291]"
          aria-hidden
        />
        <span className="truncate font-primary-bold text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-2">
        <HiOutlineChevronUp
          size={12}
          className="shrink-0 text-[#b2b2b1]"
          aria-hidden
        />
        <span className="font-primary-bold text-xs text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <FormField
        className="mt-[28px]"
        label="Personal Access Token"
        value="figd_xxxxxxxxxxxxxxxxxx"
        boxClassName="h-[36px] border border-[#a5adad]"
        valueClassName="text-2xs text-[#737470]"
      />

      <FormField
        className="mt-[11px]"
        label="Design URL"
        value="https://www.figma.com/file/:"
        boxClassName="h-[37px] border-2 border-[#929291]"
        valueClassName="text-2xs text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px]">
        <PanelButton>Awesome</PanelButton>
        <PanelButton>Prepare</PanelButton>
      </div>

      <span className="mt-[47px] font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);

const FormField = ({
  label,
  value,
  boxClassName,
  valueClassName,
  className,
}: FormFieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-2">
      <span className="font-primary-bold text-2xs text-[#a4a4a3]">{label}</span>
      <HiOutlineInformationCircle
        size={15}
        className="shrink-0 text-[#a4a4a3]"
        aria-hidden
      />
    </div>
    <div
      className={cx(
        "mt-3 flex w-full items-center bg-[#272822] px-[19px]",
        boxClassName
      )}
    >
      <span className={cx("truncate font-primary-bold", valueClassName)}>
        {value}
      </span>
    </div>
  </div>
);

const PanelButton = ({ children }: PanelButtonProps): JSX.Element => (
  <span className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]">
    {children}
  </span>
);

interface FormFieldProps {
  label: string;
  value: string;
  boxClassName: string;
  valueClassName: string;
  className?: string;
}

interface PanelButtonProps {
  children: ReactNode;
}
