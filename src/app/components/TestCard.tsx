import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

import { Button } from "@app/components/button/button";

interface TestCardField {
  id: string;
  label: string;
  placeholder: string;
}

const FIELDS: TestCardField[] = [
  {
    id: "personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxxxx",
  },
  {
    id: "design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/",
  },
];

const ACTIONS = ["Awesome", "Prepare"] as const;

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark w-[508px] bg-elevation-surface px-10 py-12 font-primary text-font"
  >
    <header className="flex items-start justify-between gap-4">
      <h1 className="font-primary-bold text-xl">UI magician Agent</h1>

      <button
        type="button"
        aria-label="Agent settings"
        className="cursor-pointer text-icon-subtle hover:text-icon"
      >
        <FiSettings aria-hidden size={24} />
      </button>
    </header>

    <div className="mt-4 flex items-center gap-3">
      <FiChevronUp aria-hidden size={20} className="shrink-0 text-icon-subtle" />
      <span className="max-w-[340px] truncate text-lg text-font-subtle">
        From entire frame to a single component
      </span>
    </div>

    <section className="mt-32">
      <h2 className="flex items-center gap-3 font-primary-bold text-2xl">
        <FiChevronUp aria-hidden size={24} className="shrink-0" />
        Add New Design
      </h2>

      <div className="mt-6 flex flex-col gap-6">
        {FIELDS.map((field) => (
          <div key={field.id}>
            <div className="flex items-center gap-10">
              <label htmlFor={field.id} className="text-lg text-font-subtle">
                {field.label}
              </label>
              <FiInfo
                aria-hidden
                size={20}
                className="shrink-0 text-icon-subtle"
              />
            </div>

            <input
              id={field.id}
              name={field.id}
              type="text"
              placeholder={field.placeholder}
              className="mt-3 w-full rounded-md border border-border-bold bg-background-input px-3 py-3 text-lg text-font placeholder:text-font-subtlest"
            />
          </div>
        ))}
      </div>

      <div className="mt-12 flex gap-8">
        {ACTIONS.map((label) => (
          <Button key={label} color="neutral" className="flex-1 py-3">
            {label}
          </Button>
        ))}
      </div>
    </section>

    <h2 className="mt-32 font-primary-bold text-2xl text-font-subtle">
      Recent Breakdowns
    </h2>
  </div>
);
