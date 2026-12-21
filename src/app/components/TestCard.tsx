import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static content lifted from the Figma frame this component reproduces. The two
 * inputs share one markup block, so they are described as data rather than
 * written out twice.
 */
const FIELDS = [
  {
    id: "test-card-personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
  },
] as const;

const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] rounded-md bg-[#1b1b1b] px-5 pb-16 pt-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={12} className="shrink-0 text-[#8b9291]" />
      <span className="font-primary-bold text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={14} className="shrink-0 text-[#b2b2b1]" />
      <span className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex flex-col gap-2.5">
      {FIELDS.map((field) => (
        <div key={field.id} className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <label
              htmlFor={field.id}
              className="font-primary-bold text-2xs text-[#a4a4a3]"
            >
              {field.label}
            </label>
            <FiInfo aria-hidden size={14} className="text-[#a4a4a3]" />
          </div>
          <input
            id={field.id}
            readOnly
            placeholder={field.placeholder}
            className="h-10 w-full rounded-sm border border-[#a5adad] bg-[#272822] px-4 font-primary-bold text-2xs text-[#737470] placeholder:text-[#737470] focus-visible:outline-none"
          />
        </div>
      ))}
    </div>

    <div className="mt-[18px] flex justify-center gap-4">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <h2 className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);
