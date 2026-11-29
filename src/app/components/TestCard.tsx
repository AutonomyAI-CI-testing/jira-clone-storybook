import type { ReactElement } from "react";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke test: a static stand-in for the "UI magician Agent" Figma panel.
 *
 * Colours are literals on purpose. This repo's Tailwind config replaces the
 * default palette (so `bg-gray-800` and friends do not exist) and none of the
 * semantic theme tokens match this design's dark/rust scheme. The request
 * explicitly allowed approximated values.
 */
const PANEL =
  "w-[508px] max-w-full bg-[#131313] px-[42px] py-10 font-primary text-[#e6e6e6]";

const HEADING = "font-primary-black text-xl text-[#f2f2f2]";

const ACTION_BUTTON =
  "h-[52px] flex-1 rounded-md bg-[#8a3a17] px-6 font-primary-bold text-base text-[#d6d6d6] hover:bg-[#9c4520] active:bg-[#783112]";

const ACTION_LABELS = ["Awesome", "Prepare"] as const;

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}

const Field = ({ id, label, placeholder }: FieldProps): ReactElement => (
  <div className="mt-8">
    <label
      htmlFor={id}
      className="flex items-center gap-2.5 text-base text-[#ededed]"
    >
      {label}
      <FiInfo aria-hidden size={19} />
    </label>
    <input
      id={id}
      name={id}
      type="text"
      placeholder={placeholder}
      className="mt-2 h-[52px] w-full rounded-md border border-[#6e6e6e] bg-[#2a2a2a] px-4 text-base text-[#e6e6e6] placeholder:text-[#8f8f8f]"
    />
  </div>
);

export const TestCard = (): ReactElement => (
  <div id="testElem" className={PANEL}>
    <header className="flex items-center justify-between">
      <h1 className="font-primary-black text-2xl text-[#f2f2f2]">
        UI magician Agent
      </h1>
      <button
        type="button"
        aria-label="Settings"
        className="flex items-center justify-center text-[#d0d0d0] hover:text-white"
      >
        <FiSettings size={26} />
      </button>
    </header>

    <div className="mt-5 flex items-center gap-3 text-[#a9a9a9]">
      <FiChevronUp aria-hidden size={22} />
      <span className="truncate font-primary-light text-base">
        From entire frame to a singl...
      </span>
    </div>

    <section className="mt-32">
      <h2 className={`flex items-center gap-3 ${HEADING}`}>
        <FiChevronUp aria-hidden size={24} />
        Add New Design
      </h2>

      <Field
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxxx"
      />
      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/"
      />

      <div className="mt-10 flex items-center gap-9">
        {ACTION_LABELS.map((label) => (
          <button key={label} type="button" className={ACTION_BUTTON}>
            {label}
          </button>
        ))}
      </div>
    </section>

    <h2 className={`mt-24 ${HEADING}`}>Recent Breakdowns</h2>
  </div>
);
