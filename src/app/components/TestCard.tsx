import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

const BUTTON_CLASS =
  "h-[62px] w-[170px] rounded-lg bg-[#9c4213] font-primary text-base text-[#b9b9b9] hover:bg-[#8a3a10]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[508px] flex-col bg-[#1e1e1e] px-10 pb-16 pt-12 font-primary text-[#d7d7d7]"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-xl text-[#d7d7d7]">
        UI magician Agent
      </h1>
      <button
        type="button"
        aria-label="Open settings"
        className="text-[#b0b0b0]"
      >
        <FaCog aria-hidden size={24} />
      </button>
    </div>

    <div className="mt-8 flex items-center gap-3 pr-20">
      <FaChevronUp aria-hidden size={16} className="shrink-0 text-[#b0b0b0]" />
      <span className="truncate font-primary-light text-base text-[#cfcfcf]">
        From entire frame to a single component
      </span>
    </div>

    <h2 className="mt-40 flex items-center gap-3 font-primary-bold text-xl text-[#e6e6e6]">
      <FaChevronUp aria-hidden size={18} className="shrink-0" />
      Add New Design
    </h2>

    <TestCardField
      className="mt-14"
      id="personal-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxx"
    />
    <TestCardField
      className="mt-10"
      id="design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/"
    />

    <div className="mt-16 flex gap-9 pl-12">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h2 className="mt-28 font-primary-bold text-xl text-[#e6e6e6]">
      Recent Breakdowns
    </h2>
  </div>
);

const TestCardField = ({
  id,
  label,
  placeholder,
  className,
}: TestCardFieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-light text-base text-[#c9c9c9]"
      >
        {label}
      </label>
      <FaInfoCircle aria-hidden size={18} className="text-[#c9c9c9]" />
    </div>
    <input
      id={id}
      name={id}
      type="text"
      placeholder={placeholder}
      className="mt-7 h-14 w-full rounded border border-[#6e6e6e] bg-[#262626] px-4 font-primary-light text-base text-[#e6e6e6] placeholder:text-[#8a8a8a]"
    />
  </div>
);

interface TestCardFieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
}
