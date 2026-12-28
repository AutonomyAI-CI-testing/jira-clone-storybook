import { HiOutlineChevronUp, HiOutlineCog } from "react-icons/hi";
import { RiInformationLine } from "react-icons/ri";
import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col rounded bg-elevation-surface-overlay px-5 pb-16 pt-5 shadow-md"
  >
    <div className="flex items-start justify-between gap-2">
      <h2 className="font-primary-bold text-xs text-font">UI magician Agent</h2>
      <HiOutlineCog
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-font-subtle"
      />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <HiOutlineChevronUp
        aria-hidden="true"
        className="h-3 w-3 shrink-0 text-font-subtle"
      />
      <span className="min-w-0 flex-1 truncate font-primary-light text-2xs text-font-subtle">
        From entire frame to a single component
      </span>
    </div>

    <h2 className="mt-20 flex items-center gap-2 font-primary-bold text-xs text-font">
      <HiOutlineChevronUp aria-hidden="true" className="h-3 w-3 shrink-0" />
      Add New Design
    </h2>

    <div className="mt-7 flex flex-col gap-3">
      <Field
        id="test-card-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <Field
        id="test-card-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />
    </div>

    <div className="mt-6 flex justify-center gap-4">
      <Button className="px-6">Awesome</Button>
      <Button className="px-6">Prepare</Button>
    </div>

    <h2 className="mt-12 font-primary-bold text-xs text-font">
      Recent Breakdowns
    </h2>
  </div>
);

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-1">
      <label
        htmlFor={id}
        className="font-primary-bold text-2xs text-font-subtle"
      >
        {label}
      </label>
      <RiInformationLine
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-font-subtlest"
      />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="w-full rounded-md bg-background-input px-3 py-2.5 font-primary-light text-2xs text-font outline outline-2 outline-border-bold placeholder:text-font-subtlest focus-visible:outline-border-brand"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}
