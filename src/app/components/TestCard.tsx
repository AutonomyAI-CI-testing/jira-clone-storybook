import { FaChevronUp, FaCog } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[508px] flex-col rounded-md bg-elevation-surface-overlay p-6 font-primary text-font"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-primary-bold text-xl">UI magician Agent</h1>
        <span className="text-icon-subtle" title="Settings">
          <FaCog aria-hidden size={22} />
        </span>
      </div>

      <div className="mt-7 flex items-center gap-4">
        <FaChevronUp
          aria-hidden
          size={16}
          className="shrink-0 text-icon-subtle"
        />
        <span className="truncate font-primary-light text-sm text-font-subtle">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-24 flex items-center gap-4">
        <FaChevronUp
          aria-hidden
          size={16}
          className="shrink-0 text-icon-subtle"
        />
        <h2 className="font-primary-bold text-lg">Add New Design</h2>
      </div>

      <div className="mt-7 flex flex-col gap-5">
        <Field
          id="test-card-access-token"
          label="Personal Access Token"
          hint="Where to find your Figma personal access token"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
        />
        <Field
          id="test-card-design-url"
          label="Design URL"
          hint="The Figma file URL you want to break down"
          placeholder="https://www.figma.com/file/"
        />
      </div>

      <div className="mt-10 flex gap-9">
        <Button color="danger" className="h-11 w-[170px]">
          Awesome
        </Button>
        <Button color="danger" className="h-11 w-[170px]">
          Prepare
        </Button>
      </div>

      <h2 className="mt-24 font-primary-bold text-lg">Recent Breakdowns</h2>
    </div>
  );
};

const Field = ({ id, label, hint, placeholder }: FieldProps): JSX.Element => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <label htmlFor={id} className="font-primary-light text-sm text-font">
          {label}
        </label>
        <span className="text-icon-subtle" title={hint}>
          <IoInformationCircleOutline aria-hidden size={18} />
        </span>
      </div>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background-input p-3 font-primary-light text-sm text-font placeholder:text-font-subtlest"
      />
    </div>
  );
};

interface FieldProps {
  id: string;
  label: string;
  hint: string;
  placeholder: string;
}
