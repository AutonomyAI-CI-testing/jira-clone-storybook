import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import cx from "classix";

// The frame's own palette is a fixed dark one that the app's semantic tokens do
// not cover, so this smoke-test card carries the frame's literal values.
const inputClass =
  "mt-[10px] w-full bg-[#272822] px-5 font-primary-bold text-[#737470] placeholder:text-[#737470]";

const actionClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078] duration-200 ease-in-out hover:bg-[#9a4420] active:bg-[#6f3013]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#000000] px-5 pt-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <span>UI magician Agent</span>
      <button
        type="button"
        aria-label="Agent settings"
        className="flex items-center justify-center duration-200 ease-in-out hover:text-white active:text-[#8b9291]"
      >
        <FiSettings size={14} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <FiChevronUp size={10} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp size={12} />
      <span className="text-[#b2b2b1]">Add New Design</span>
    </div>

    <FieldLabel label="Personal Access Token" className="mt-[28px]" />
    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        inputClass,
        "h-[39px] border border-[#a5adad] text-[11.5px] leading-[13.92px]"
      )}
    />

    <FieldLabel label="Design URL" className="mt-[10px]" />
    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className={cx(
        inputClass,
        "mt-[9px] h-[41px] border-2 border-[#929291] text-[10.5px] leading-[12.71px]"
      )}
    />

    <div className="mt-[21px] flex gap-[17px]">
      <button type="button" className={actionClass}>
        Awesome
      </button>
      <button type="button" className={actionClass}>
        Prepare
      </button>
    </div>

    <span className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</span>
  </div>
);

const FieldLabel = ({
  label,
  className = "",
}: FieldLabelProps): JSX.Element => (
  <span
    className={cx(
      "flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a4a4a3]",
      className
    )}
  >
    {label}
    <button
      type="button"
      aria-label={`About ${label}`}
      className="flex items-center justify-center duration-200 ease-in-out hover:text-white active:text-[#8b9291]"
    >
      <FiInfo size={15} />
    </button>
  </span>
);

interface FieldLabelProps {
  label: string;
  className?: string;
}
