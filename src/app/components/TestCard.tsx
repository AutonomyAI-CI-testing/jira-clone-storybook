import { FaChevronUp, FaCircleInfo, FaGear } from "react-icons/fa6";
import cx from "classix";

const FIELD =
  "w-[211px] bg-[#272822] px-[19px] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078] placeholder:text-[#737470]";

const BUTTON =
  "h-[40px] w-[87px] rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]";

const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  boxClassName: string;
  className?: string;
}

/**
 * A labelled, bordered field. The card is a static reproduction of a Figma
 * frame, so the field takes no value and holds no state.
 */
const Field = ({
  id,
  label,
  placeholder,
  boxClassName,
  className = "",
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-[6px] text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
      <label htmlFor={id} className="font-primary">
        {label}
      </label>
      <FaCircleInfo aria-hidden className="shrink-0" size={15} />
    </div>
    <input
      id={id}
      placeholder={placeholder}
      className={cx(FIELD, "mt-[10px]", boxClassName)}
    />
  </div>
);

/**
 * A static, self-contained reproduction of the "UI magician Agent" frame.
 * It takes no props and nothing in it is wired up — it exists so the design can
 * be seen rendered.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1c1c1c] px-5 pt-5 pb-[62px] font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <h1 className="font-primary-bold">UI magician Agent</h1>
      <FaGear aria-hidden className="mt-px shrink-0" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <FaChevronUp aria-hidden className="shrink-0" size={8} />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <h2 className="mt-[76px] flex items-center gap-[9px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <FaChevronUp aria-hidden className="shrink-0" size={12} />
      Add New Design
    </h2>

    <Field
      id="test-card-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      boxClassName="h-[36px] border border-[#a5adad]"
      className="mt-[27px]"
    />

    <Field
      id="test-card-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      boxClassName="h-[37px] border-2 border-[#929291]"
      className="mt-[12px]"
    />

    <div className="mt-5 flex gap-[15px] pl-[23px]">
      {BUTTON_LABELS.map((label) => (
        <button key={label} type="button" className={BUTTON}>
          {label}
        </button>
      ))}
    </div>

    <h2 className="mt-[45px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
