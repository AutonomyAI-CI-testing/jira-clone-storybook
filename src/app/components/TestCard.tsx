import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { Button } from "@app/components/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[508px] flex-col bg-elevation-surface px-10 pt-10 pb-8 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-black text-xl">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className="rounded-full p-1 text-icon hover:bg-background-brand-subtlest hover:text-icon-brand"
      >
        <IoSettingsOutline aria-hidden="true" className="text-2xl" />
      </button>
    </div>

    <div className="mt-6 flex items-center gap-2 text-sm text-font-subtle">
      <IoChevronUp aria-hidden="true" className="text-lg" />
      <span>From entire frame to a singl…</span>
    </div>

    <section className="mt-28">
      <div className="flex items-center gap-2">
        <IoChevronUp aria-hidden="true" className="text-xl" />
        <h3 className="font-primary-black text-2xl">Add New Design</h3>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <CardField
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
        />
        <CardField
          label="Design URL"
          placeholder="https://www.figma.com/file/"
        />
      </div>

      <div className="mt-10 flex gap-10">
        <Button
          color="primary"
          variant="contained"
          size="lg"
          className="w-[170px]"
        >
          Awesome
        </Button>
        <Button
          color="primary"
          variant="contained"
          size="lg"
          className="w-[170px]"
        >
          Prepare
        </Button>
      </div>
    </section>

    <h3 className="mt-24 font-primary-black text-xl">Recent Breakdowns</h3>
  </div>
);

const CardField = ({ label, placeholder }: CardFieldProps): JSX.Element => (
  <label className="flex flex-col gap-2">
    <span className="flex items-center gap-2">
      <span className="font-primary text-sm text-font-subtle">{label}</span>
      <IoInformationCircleOutline
        aria-hidden="true"
        className="text-lg text-font-subtle"
      />
    </span>
    <input
      type="text"
      placeholder={placeholder}
      className="h-16 w-full rounded border-none bg-background-input px-4 text-font outline outline-2 outline-border-input placeholder:font-primary-light placeholder:text-font-subtlest focus-visible:outline-border-brand"
    />
  </label>
);

interface CardFieldProps {
  label: string;
  placeholder: string;
}
