import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

interface DesignSourceField {
  id: string;
  label: string;
  placeholder: string;
}

const DESIGN_SOURCE_FIELDS: DesignSourceField[] = [
  {
    id: "figma-personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
  },
  {
    id: "figma-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/",
  },
];

/**
 * Static smoke-test panel. Renders the "UI magician Agent" frame: a dark,
 * narrow settings panel with a title row, a collapsed summary row, an
 * "Add New Design" form and a "Recent Breakdowns" heading.
 *
 * Self-contained on purpose: no props, no state, no behaviour.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[508px] flex-col bg-[#1b1b1b] px-10 pb-24 pt-10 font-primary text-[#f2f2f2]"
  >
    <div className="flex items-center justify-between gap-4">
      <h2 className="font-primary-bold text-2xl">UI magician Agent</h2>
      <FiSettings aria-hidden className="shrink-0 text-2xl text-[#e8e8e8]" />
    </div>

    <div className="mt-10 flex items-center gap-4 text-xl text-[#b0b0b0]">
      <FiChevronUp aria-hidden className="shrink-0 text-2xl text-[#d0d0d0]" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-24">
      <div className="flex items-center gap-3">
        <FiChevronUp aria-hidden className="shrink-0 text-2xl text-[#e8e8e8]" />
        <h3 className="font-primary-bold text-2xl">Add New Design</h3>
      </div>

      <div className="mt-12 flex flex-col gap-6">
        {DESIGN_SOURCE_FIELDS.map((field) => (
          <div key={field.id} className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <label htmlFor={field.id} className="text-xl text-[#cccccc]">
                {field.label}
              </label>
              <FiInfo aria-hidden className="shrink-0 text-xl text-[#cccccc]" />
            </div>
            <input
              id={field.id}
              type="text"
              placeholder={field.placeholder}
              className="h-[72px] w-full rounded-md border border-[#8a8a8a] bg-[#141414] px-8 text-lg text-[#e6e6e6] placeholder:text-[#909090]"
            />
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center gap-9">
        <button
          type="button"
          className="flex h-[72px] w-[170px] cursor-pointer items-center justify-center rounded-md bg-[#b8460f] text-xl text-[#dedede] hover:bg-[#a03c0c]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[72px] w-[170px] cursor-pointer items-center justify-center rounded-md bg-[#b8460f] text-xl text-[#dedede] hover:bg-[#a03c0c]"
        >
          Prepare
        </button>
      </div>
    </div>

    <h3 className="mt-24 font-primary-bold text-2xl">Recent Breakdowns</h3>
  </div>
);
