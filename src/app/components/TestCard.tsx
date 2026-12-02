import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark flex w-[508px] flex-col bg-elevation-surface px-10 py-10 font-primary text-font"
  >
    <div className="flex items-start justify-between gap-4">
      <h2 className="font-primary-black text-2xl">UI magician Agent</h2>
      <IoSettingsOutline aria-hidden className="shrink-0 text-icon" size={26} />
    </div>

    <div className="mt-10 flex w-full items-center gap-2 text-lg text-font-subtle">
      <IoChevronUp aria-hidden className="shrink-0" size={20} />
      <span className="truncate">From entire frame to a singl…</span>
    </div>

    <div className="mt-20 flex w-full items-center gap-2">
      <IoChevronUp aria-hidden className="shrink-0" size={24} />
      <h3 className="font-primary-bold text-xl">Add New Design</h3>
    </div>

    <div className="mt-7 flex flex-col gap-7">
      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
      />
      <Field label="Design URL" placeholder="https://www.figma.com/file/" />
    </div>

    <div className="mt-9 flex items-center gap-9">
      <Button className="w-[170px]" size="lg">
        Awesome
      </Button>
      <Button className="w-[170px]" size="lg">
        Prepare
      </Button>
    </div>

    <h3 className="mt-28 font-primary-bold text-xl">Recent Breakdowns</h3>
  </div>
);

const Field = ({ label, placeholder }: FieldProps): JSX.Element => (
  <label className="flex flex-col gap-3">
    <span className="flex items-center gap-2 text-base text-font">
      {label}
      <IoInformationCircleOutline aria-hidden className="text-icon" size={18} />
    </span>
    <input
      type="text"
      readOnly
      placeholder={placeholder}
      className={cx(
        "h-[54px] w-full rounded border-none bg-background-input px-6",
        "outline outline-2 outline-border-input",
        "placeholder:font-primary-light placeholder:text-base placeholder:text-font-subtlest"
      )}
    />
  </label>
);

interface FieldProps {
  label: string;
  placeholder: string;
}
