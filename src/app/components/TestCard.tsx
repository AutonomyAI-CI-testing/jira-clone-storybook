import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const fieldClassName =
  "mt-4 h-[70px] w-full rounded border border-[#8f8f8f] bg-[#1a1a1a] px-4 text-lg text-white placeholder:text-[#8f8f8f]";

const actionButtonClassName =
  "h-[70px] w-[170px] rounded bg-[#b04a1e] font-primary-bold text-xl text-white transition-colors hover:bg-[#9c3f18] active:bg-[#8a3714]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[1016px] w-[508px] flex-col bg-[#141414] px-6 py-7 font-primary-light text-white"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-2xl">UI magician Agent</h1>
      <FiSettings aria-hidden size={26} className="text-white" />
    </div>

    <div className="mt-6 flex items-center gap-3 text-[#a3a3a3]">
      <FiChevronUp aria-hidden size={18} className="shrink-0" />
      <span className="truncate text-lg">From entire frame to a singl...</span>
    </div>

    <div className="mt-[140px] flex items-center gap-3">
      <FiChevronUp aria-hidden size={22} className="shrink-0" />
      <h2 className="font-primary-bold text-2xl">Add New Design</h2>
    </div>

    <Field
      id="testElem-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
      className="mt-10"
    />
    <Field
      id="testElem-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/"
      className="mt-8"
    />

    <div className="mt-10 flex gap-9">
      <button type="button" className={actionButtonClassName}>
        Awesome
      </button>
      <button type="button" className={actionButtonClassName}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[90px] font-primary-bold text-2xl">Recent Breakdowns</h2>
  </div>
);

const Field = ({ id, label, placeholder, className }: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-lg text-[#d4d4d4]">
        {label}
      </label>
      <FiInfo aria-hidden size={20} className="text-white" />
    </div>
    <input id={id} type="text" placeholder={placeholder} className={fieldClassName} />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
}
