import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * A static reproduction of the "UI magician Agent" Figma frame, built from the
 * values in the frame's extracted style guide (254x508 at 1x). It takes no
 * props and holds its own content: the two fields and the two buttons are
 * inert, so the card is a picture of the frame drawn with real controls.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="relative h-[508px] w-[254px] overflow-hidden bg-black px-5 pt-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Settings"
        className="flex items-center text-[#b5b5b5]"
      >
        <FaCog size={15} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FaChevronUp size={8} aria-hidden="true" className="text-[#8b9291]" />
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FaChevronUp size={10} aria-hidden="true" className="text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-[28px]"
      label="Personal Access Token"
      labelClassName="text-[#a4a4a3]"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="h-9 border border-[#a5adad] text-[#737470] placeholder:text-[#737470]"
    />

    <Field
      className="mt-[11px]"
      label="Design URL"
      labelClassName="text-[#a3a3a2]"
      placeholder="https://www.figma.com/file/:"
      inputClassName="h-[37px] border-2 border-[#929291] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex justify-end gap-4">
      <CardButton>Awesome</CardButton>
      <CardButton>Prepare</CardButton>
    </div>

    <p className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

interface FieldProps {
  /** Top margin, which the frame sets differently for each field. */
  className: string;
  label: string;
  /** Colour of the label and of the info mark beside it. */
  labelClassName: string;
  placeholder: string;
  /** Border, height and text colour, which differ between the two fields. */
  inputClassName: string;
}

const Field = ({
  className,
  label,
  labelClassName,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => (
  <>
    <div className={cx("flex items-center gap-4", className)}>
      <span
        className={cx(
          "font-primary-bold text-[11.5px] leading-[13.92px]",
          labelClassName
        )}
      >
        {label}
      </span>
      <FaInfoCircle
        size={15}
        role="img"
        aria-label={`More information: ${label}`}
        className={labelClassName}
      />
    </div>
    <input
      type="text"
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-[11px] w-[211px] bg-[#272822] px-5 font-primary text-[11.5px] leading-[13.92px]",
        inputClassName
      )}
    />
  </>
);

const CardButton = ({ children }: { children: string }): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
  >
    {children}
  </button>
);
