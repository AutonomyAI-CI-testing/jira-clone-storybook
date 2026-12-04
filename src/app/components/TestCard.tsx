import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark flex w-[254px] flex-col bg-elevation-surface px-5 py-5 text-font"
  >
    <header className="flex items-center justify-between gap-4">
      <h2 className="font-primary-bold text-sm">UI magician Agent</h2>
      <FiSettings aria-hidden className="shrink-0 text-icon-subtle" size={16} />
    </header>

    <div className="mt-4 flex items-center gap-2 text-xs text-font-subtlest">
      <FiChevronUp aria-hidden className="shrink-0" size={12} />
      <span className="truncate">From entire frame to a singl…</span>
    </div>

    <section className="mt-10 flex flex-col gap-5">
      <h3 className="flex items-center gap-2 font-primary-bold text-sm">
        <FiChevronUp aria-hidden className="shrink-0" size={14} />
        Add New Design
      </h3>

      <Field
        id="test-card-access-token"
        name="accessToken"
        type="text"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />

      <Field
        id="test-card-design-url"
        name="designUrl"
        type="url"
        label="Design URL"
        placeholder="https://www.figma.com/file/"
      />

      <div className="flex justify-center gap-4">
        <Button type="button">Awesome</Button>
        <Button type="button">Prepare</Button>
      </div>
    </section>

    <h3 className="mt-12 font-primary-bold text-sm text-font-subtlest">
      Recent Breakdowns
    </h3>
  </div>
);

const Field = ({
  id,
  name,
  type,
  label,
  placeholder,
}: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-2">
    <label
      htmlFor={id}
      className="flex w-fit items-center gap-2 font-primary-bold text-xs text-font-subtle"
    >
      {label}
      <FiInfo aria-hidden className="shrink-0" size={15} />
    </label>
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      className="rounded-md border border-border bg-background-input px-3 py-2 text-xs text-font placeholder:text-font-subtlest"
    />
  </div>
);

interface FieldProps {
  id: string;
  name: string;
  type: "text" | "url";
  label: string;
  placeholder: string;
}
