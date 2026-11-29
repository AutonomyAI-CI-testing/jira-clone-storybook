import cx from "classix";
import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings3Line,
} from "react-icons/ri";

interface Field {
  id: string;
  label: string;
  placeholder: string;
  className: string;
}

const FIELDS: Field[] = [
  {
    id: "test-card-personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxxxx",
    className: "mt-14",
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file:",
    className: "mt-12",
  },
];

const BUTTONS = ["Awesome", "Prepare"];

const LABEL_CLASS = "font-primary-light text-[15px] text-[#c6c6c6]";

const INPUT_CLASS =
  "w-full rounded border border-[#767676] bg-[#2b2b2b] px-3 py-4 font-primary-light text-[15px] text-[#d7d7d7] outline-none placeholder:text-[#8c8c8c]";

const BUTTON_CLASS =
  "rounded-lg bg-[#b0471f] px-8 py-3 font-primary-light text-[15px] text-[#f2e9e4]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[508px] flex-col bg-[#141414] px-10 py-12 font-primary text-[#d7d7d7]"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-[20px]">UI magician Agent</h2>
      <RiSettings3Line size={26} className="text-[#9a9a9a]" />
    </div>

    <div className="mt-10 flex items-center gap-2 text-[#9a9a9a]">
      <RiArrowUpSLine size={22} className="shrink-0" />
      <span className="truncate font-primary-light text-[15px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-40 flex items-center gap-2">
      <RiArrowUpSLine size={24} className="shrink-0" />
      <h3 className="text-[21px]">Add New Design</h3>
    </div>

    {FIELDS.map((field) => (
      <div key={field.id} className={cx("flex flex-col gap-5", field.className)}>
        <div className="flex items-center gap-4">
          <label htmlFor={field.id} className={LABEL_CLASS}>
            {field.label}
          </label>
          <RiInformationLine size={18} className="shrink-0 text-[#9a9a9a]" />
        </div>
        <input
          id={field.id}
          placeholder={field.placeholder}
          className={INPUT_CLASS}
        />
      </div>
    ))}

    <div className="mt-16 flex gap-8">
      {BUTTONS.map((label) => (
        <button key={label} type="button" className={BUTTON_CLASS}>
          {label}
        </button>
      ))}
    </div>

    <h3 className="mt-32 text-[21px]">Recent Breakdowns</h3>
  </div>
);
