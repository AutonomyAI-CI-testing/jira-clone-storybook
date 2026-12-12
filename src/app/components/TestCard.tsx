import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "@app/components/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-overlay px-5 py-5 text-font"
  >
    <div className="flex items-start justify-between gap-4">
      <h2 className="font-primary-black text-sm">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className="rounded-full p-1 text-icon-subtle duration-100 ease-linear hover:bg-background-neutral hover:text-icon"
      >
        <FiSettings aria-hidden size={16} />
      </button>
    </div>

    <div className="mt-5 flex items-center gap-3 text-font-subtle">
      <FiChevronUp aria-hidden className="shrink-0" size={14} />
      <span className="truncate font-primary-light text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    <section className="mt-14">
      <div className="flex items-center gap-2">
        <FiChevronUp aria-hidden className="shrink-0" size={16} />
        <h3 className="font-primary-black text-sm">Add New Design</h3>
      </div>

      <div className="mt-7 flex flex-col gap-5">
        <TestField
          id="test-card-access-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
        />
        <TestField
          id="test-card-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/"
        />
      </div>

      <div className="mt-5 flex justify-center gap-4">
        <Button color="warning" className="h-10 w-[87px] text-2xs">
          Awesome
        </Button>
        <Button color="warning" className="h-10 w-[87px] text-2xs">
          Prepare
        </Button>
      </div>
    </section>

    <h3 className="mt-16 font-primary-black text-sm">Recent Breakdowns</h3>
  </div>
);

const TestField = ({ id, label, placeholder }: TestFieldProps): JSX.Element => (
  <div>
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-bold text-2xs text-font-subtle"
      >
        {label}
      </label>
      <FiInfo aria-hidden className="text-icon-subtle" size={15} />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="mt-2 w-full rounded border border-border-input bg-background-input p-2 font-primary-bold text-2xs text-font placeholder:font-primary-light placeholder:text-font-subtlest"
    />
  </div>
);

interface TestFieldProps {
  id: string;
  label: string;
  placeholder: string;
}
