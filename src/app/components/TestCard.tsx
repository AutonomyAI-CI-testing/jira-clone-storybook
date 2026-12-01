import {
  HiOutlineChevronUp,
  HiOutlineCog6Tooth,
  HiOutlineInformationCircle,
} from "react-icons/hi2";

const FIELD_INPUT_CLASS_NAME =
  "mt-4 w-full rounded-md border border-[#4d4d4d] bg-[#1f1f1f] px-4 py-4 font-primary text-base text-[#e8e8e8] placeholder:text-[#8a8a8a]";

const ACTION_BUTTON_CLASS_NAME =
  "w-[172px] rounded-md bg-[#a63e1b] py-4 font-primary text-lg text-[#9e9e9e] hover:bg-[#b8481f] active:bg-[#8f3417]";

const SECTION_HEADING_CLASS_NAME =
  "font-primary-black text-2xl leading-none text-[#d5d5d5]";

const Field = ({ id, label, placeholder, type = "text" }: FieldProps) => (
  <div>
    <div className="flex items-center justify-between">
      <label htmlFor={id} className="text-base text-[#b0b0b0]">
        {label}
      </label>
      <HiOutlineInformationCircle
        aria-hidden
        size={26}
        className="shrink-0 text-[#c9c9c9]"
      />
    </div>
    <input
      id={id}
      name={id}
      type={type}
      placeholder={placeholder}
      className={FIELD_INPUT_CLASS_NAME}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  type?: "text" | "url";
}

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[508px] max-w-full bg-[#1c1c1c] px-10 py-8 font-primary text-[#b0b0b0]"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-black text-[22px] leading-none text-[#e8e8e8]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Agent settings"
          className="-mr-1 -mt-1 shrink-0 rounded-md p-1 text-[#c9c9c9] hover:bg-white/10"
        >
          <HiOutlineCog6Tooth aria-hidden size={26} />
        </button>
      </div>

      <div className="mt-6 flex min-w-0 items-center gap-3 text-[#9e9e9e]">
        <HiOutlineChevronUp aria-hidden size={20} className="shrink-0" />
        <span className="truncate text-base">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-16 flex items-center gap-3">
        <HiOutlineChevronUp
          aria-hidden
          size={22}
          className="shrink-0 text-[#d5d5d5]"
        />
        <h3 className={SECTION_HEADING_CLASS_NAME}>Add New Design</h3>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <Field
          id="testcard-access-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxxx"
        />
        <Field
          id="testcard-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/"
          type="url"
        />
      </div>

      <div className="mt-12 flex justify-center gap-8">
        <button type="button" className={ACTION_BUTTON_CLASS_NAME}>
          Awesome
        </button>
        <button type="button" className={ACTION_BUTTON_CLASS_NAME}>
          Prepare
        </button>
      </div>

      <h3 className={`mt-24 ${SECTION_HEADING_CLASS_NAME}`}>
        Recent Breakdowns
      </h3>
    </div>
  );
};
