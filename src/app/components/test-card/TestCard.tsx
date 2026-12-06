import cx from "classix";
import { IoInformationCircleOutline } from "react-icons/io5";
import { LuChevronUp, LuSettings } from "react-icons/lu";

const iconClass = "shrink-0";

const buttonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]";

type FieldOutline = "thin" | "thick";

interface FieldProps {
  label: string;
  placeholder: string;
  outline: FieldOutline;
  className?: string;
}

const outlineClass = (outline: FieldOutline): string =>
  outline === "thick" ? "border-2 border-[#929291]" : "border border-[#a5adad]";

const Field = ({
  label,
  placeholder,
  outline,
  className,
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col gap-3", className)}>
    <div className="flex items-center gap-3">
      <span className="font-primary-bold text-[11.5px] text-[#a4a4a3]">
        {label}
      </span>
      <IoInformationCircleOutline
        aria-hidden
        className={cx(iconClass, "text-[#a4a4a3]")}
        size={15}
      />
    </div>
    <input
      type="text"
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "h-9 w-full bg-[#272822] px-4 font-primary-light text-[11.5px]",
        "text-[#b5b5b5] placeholder:text-[#737470]",
        outlineClass(outline)
      )}
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pb-10 pt-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <LuSettings
        aria-hidden
        className={cx(iconClass, "text-[#8b9291]")}
        size={16}
      />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <LuChevronUp
        aria-hidden
        className={cx(iconClass, "text-[#8b9291]")}
        size={12}
      />
      <span className="truncate font-primary-bold text-[11.5px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[74px] flex items-center gap-2">
      <LuChevronUp
        aria-hidden
        className={cx(iconClass, "text-[#b2b2b1]")}
        size={14}
      />
      <span className="font-primary-bold text-[13.5px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-7"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      outline="thin"
    />
    <Field
      className="mt-3"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      outline="thick"
    />

    <div className="mt-6 flex justify-center gap-4">
      <button type="button" className={buttonClass}>
        Awesome
      </button>
      <button type="button" className={buttonClass}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[46px] font-primary-bold text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
