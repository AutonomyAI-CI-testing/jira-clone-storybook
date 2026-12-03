import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

import { Button } from "@app/components/button/button";

const SectionHeading = ({ children }: SectionHeadingProps): JSX.Element => (
  <div className="flex items-center gap-2">
    <FiChevronUp size={16} aria-hidden="true" className="shrink-0 text-font-subtle" />
    <h3 className="font-primary-bold text-xl">{children}</h3>
  </div>
);

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="font-primary-light text-sm text-font-subtle">
        {label}
      </label>
      <span aria-hidden="true" className="text-font-subtle">
        <FiInfo size={16} />
      </span>
    </div>
    <input
      id={id}
      name={id}
      type="text"
      autoComplete="off"
      placeholder={placeholder}
      className="w-full rounded-md border-none bg-background-input p-3 text-font outline-2 hover:bg-background-input-hovered focus-visible:bg-background-input-pressed"
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[508px] flex-col gap-6 bg-elevation-surface p-6 text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-xl">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Agent settings"
        className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-full text-icon"
      >
        <FiSettings size={20} />
      </button>
    </div>

    <div className="flex items-center gap-2">
      <FiChevronUp size={14} aria-hidden="true" className="shrink-0 text-font-subtle" />
      <p className="truncate font-primary-light text-sm text-font-subtle">
        From entire frame to a single design
      </p>
    </div>

    <SectionHeading>Add New Design</SectionHeading>

    <div className="flex flex-col gap-6">
      <Field
        id="personal-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <Field
        id="design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/"
      />
    </div>

    <div className="flex gap-4">
      <Button size="lg" className="flex-1">
        Awesome
      </Button>
      <Button size="lg" className="flex-1">
        Prepare
      </Button>
    </div>

    <SectionHeading>Recent Breakdowns</SectionHeading>
  </div>
);

interface SectionHeadingProps {
  children: React.ReactNode;
}

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}
