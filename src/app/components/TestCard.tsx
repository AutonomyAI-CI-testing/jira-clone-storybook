import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";
import cx from "classix";

const ACTION_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[1016px] w-[508px] flex-col bg-[var(--DarkNeutral100)] p-10 font-primary text-[var(--DarkNeutral1100)]"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-black text-[30px]">UI magician Agent</h2>
      <FaCog size={30} className="text-[var(--DarkNeutral1100)]" aria-hidden />
    </div>

    <div className="mt-10 flex items-center gap-3 text-[22px] text-[var(--Neutral400)]">
      <FaChevronUp size={22} aria-hidden />
      <span>From entire frame to a singl...</span>
    </div>

    <h3 className="mt-24 flex items-center gap-3 font-primary-black text-[28px]">
      <FaChevronUp size={28} aria-hidden />
      Add New Design
    </h3>

    <Field
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxx"
      className="mt-16"
    />
    <Field
      label="Design URL"
      placeholder="https://www.figma.com/file/"
      className="mt-6"
    />

    <div className="mt-14 flex gap-9">
      {ACTION_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="w-[170px] rounded bg-[var(--Orange800)] py-5 font-primary text-[22px] text-[var(--Neutral400)]"
        >
          {label}
        </button>
      ))}
    </div>

    <h3 className="mt-24 font-primary-black text-[28px]">Recent Breakdowns</h3>
  </div>
);

const Field = ({ label, placeholder, className }: FieldProps): JSX.Element => (
  <label className={cx("flex flex-col gap-4", className)}>
    <span className="flex items-center gap-3 text-[22px]">
      {label}
      <FaInfoCircle size={22} className="text-[var(--Neutral400)]" aria-hidden />
    </span>
    <input
      type="text"
      placeholder={placeholder}
      className="w-full bg-[var(--DarkNeutral250)] px-6 py-5 font-primary text-[22px] text-[var(--DarkNeutral1100)] outline outline-2 outline-[var(--Neutral500)] placeholder:text-[var(--Neutral400)] focus-visible:outline-[var(--Neutral500)]"
    />
  </label>
);

interface FieldProps {
  label: string;
  placeholder: string;
  className?: string;
}
