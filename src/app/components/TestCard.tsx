import cx from "classix";
import {
  IoCaretUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * A static redraw of the "UI magician Agent" panel from the Figma smoke-test
 * frame (254x508). Self-contained: no props, no state, no handlers.
 *
 * The sizes and colours are the design's own values, approximated. This frame
 * is a foreign design whose palette has no counterpart in the app's semantic
 * tokens, so the values are written literally here on purpose.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary-bold text-[11.5px]"
  >
    <div className="h-[9px] w-full bg-black" />

    <div className="mt-[11px] flex items-center justify-between px-5">
      <span className="text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <IoSettingsOutline
        aria-hidden
        className="shrink-0 text-[#B5B5B5]"
        size={14}
      />
    </div>

    <div className="mt-[18px] flex items-center gap-2 px-5">
      <CaretUp className="ml-[3px]" size={8} />
      <span className="min-w-0 truncate leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 px-5">
      <CaretUp className="ml-[6px]" size={12} />
      <span className="text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-[28px]"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="h-9 border-2 border-[#A5ADAD]"
    />
    <Field
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      inputClassName="h-[37px] border-4 border-[#929291]"
    />

    <div className="ml-6 mt-[22px] flex gap-[17px]">
      <DesignButton>Awesome</DesignButton>
      <DesignButton>Prepare</DesignButton>
    </div>

    <span className="mt-[47px] px-5 text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

interface FieldProps {
  label: string;
  placeholder: string;
  /** Sizing and border of the box, which differs between the two fields. */
  inputClassName: string;
  className?: string;
}

const Field = ({
  label,
  placeholder,
  inputClassName,
  className = "",
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col px-5", className)}>
    <div className="flex items-center gap-2">
      <span className="leading-[13.92px] text-[#A4A4A3]">{label}</span>
      <IoInformationCircleOutline
        aria-hidden
        className="shrink-0 text-[#A4A4A3]"
        size={15}
      />
    </div>
    <div
      className={cx(
        "mt-3 flex w-[211px] items-center bg-[#272822] pl-[19px]",
        inputClassName
      )}
    >
      <span className="min-w-0 truncate leading-[13.92px] text-[#737470]">
        {placeholder}
      </span>
    </div>
  </div>
);

interface DesignButtonProps {
  children: React.ReactNode;
}

const DesignButton = ({ children }: DesignButtonProps): JSX.Element => (
  <span className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]">
    {children}
  </span>
);

interface CaretUpProps {
  size: number;
  className?: string;
}

const CaretUp = ({ size, className = "" }: CaretUpProps): JSX.Element => (
  <IoCaretUp
    aria-hidden
    className={cx("shrink-0 text-[#B2B2B1]", className)}
    size={size}
  />
);
