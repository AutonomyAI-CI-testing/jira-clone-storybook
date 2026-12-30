import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
  borderClassName: string;
}

const Field = ({
  id,
  label,
  placeholder,
  className,
  borderClassName,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-1.5">
      <label
        htmlFor={id}
        className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        {label}
      </label>
      <FiInfo aria-hidden="true" className="text-[#a4a4a3]" size={15} />
    </div>
    <input
      id={id}
      placeholder={placeholder}
      className={cx(
        "mt-3 h-[36px] w-full bg-[#272822] px-3 font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470] focus:outline-none",
        borderClassName
      )}
    />
  </div>
);

/**
 * A static replica of the "UI magician Agent" panel from the reference Figma
 * frame. Presentational only: it takes no props and holds no data, so it can be
 * dropped anywhere to check that the frame renders.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1c1d17] px-5 pb-[62px] pt-5 text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <h1 className="font-primary-bold text-[13.5px] leading-[16.34px]">
        UI magician Agent
      </h1>
      <FiSettings
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-[#8b9291]"
        size={16}
      />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        className="shrink-0 text-[#8b9291]"
        size={12}
      />
      <span className="min-w-0 truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        className="shrink-0 text-[#b2b2b1]"
        size={12}
      />
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h2>
    </div>

    <Field
      id="test-card-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[28px]"
      borderClassName="border border-[#a5adad]"
    />

    <Field
      id="test-card-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/"
      className="mt-[11px]"
      borderClassName="border-2 border-[#929291]"
    />

    <div className="mt-[23px] flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
