import { LuChevronUp, LuInfo, LuSettings } from "react-icons/lu";

import { Button } from "../button/button";

export function TestCard() {
  return (
    <div
      id="testElem"
      className="dark flex w-[254px] flex-col bg-elevation-surface-sunken px-5 pb-16 pt-5 font-primary-light text-font"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-xs">UI magician Agent</span>
        <LuSettings
          aria-hidden
          className="shrink-0 text-font-subtle"
          size={16}
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <LuChevronUp
          aria-hidden
          className="shrink-0 text-font-subtle"
          size={12}
        />
        <span className="min-w-0 flex-1 truncate text-2xs text-font-subtle">
          From entire frame to a single component
        </span>
      </div>

      <div className="mt-20 flex items-center gap-2">
        <LuChevronUp
          aria-hidden
          className="shrink-0 text-font-subtle"
          size={14}
        />
        <span className="font-primary-bold text-xs">Add New Design</span>
      </div>

      <div className="mt-10">
        <Field
          id="testcard-personal-access-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
      </div>

      <div className="mt-12">
        <Field
          id="testcard-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
        />
      </div>

      <div className="mt-14 flex justify-center gap-4">
        <Button color="warning" className="w-[85px] py-2.5 text-2xs">
          Awesome
        </Button>
        <Button color="warning" className="w-[85px] py-2.5 text-2xs">
          Prepare
        </Button>
      </div>

      <h2 className="mt-20 font-primary-bold text-xs">Recent Breakdowns</h2>
    </div>
  );
}

function Field({ id, label, placeholder }: FieldProps) {
  return (
    <>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className="font-primary-bold text-2xs text-font-subtle"
        >
          {label}
        </label>
        <LuInfo aria-hidden className="shrink-0 text-font-subtle" size={15} />
      </div>
      <input
        id={id}
        readOnly
        placeholder={placeholder}
        className="mt-3 w-full rounded border border-border-bold bg-background-input px-3 py-2 text-2xs text-font placeholder:text-font-subtlest"
      />
    </>
  );
}

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}
