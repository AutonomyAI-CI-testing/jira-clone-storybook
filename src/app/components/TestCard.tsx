import {
  AiOutlineInfoCircle,
  AiOutlineSetting,
  AiOutlineUp,
} from "react-icons/ai";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="dark w-[508px] bg-elevation-surface p-10 font-primary text-font"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-xl">UI magician Agent</h2>
        <button
          type="button"
          aria-label="Open settings"
          className="rounded p-1 text-icon duration-200 ease-in-out hover:bg-background-neutral hover:text-icon-brand"
        >
          <AiOutlineSetting size={24} />
        </button>
      </div>

      <div className="mt-10 flex items-center gap-2 text-font-subtle">
        <AiOutlineUp size={18} aria-hidden="true" />
        <span className="truncate text-base">
          From entire frame to a singl...
        </span>
      </div>

      <section className="mt-40">
        <div className="flex items-center gap-2">
          <AiOutlineUp size={20} aria-hidden="true" />
          <h3 className="font-primary-bold text-xl">Add New Design</h3>
        </div>

        <Field
          id="test-card-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
        />
        <Field
          id="test-card-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/"
        />

        <div className="mt-14 flex justify-end gap-9">
          {BUTTON_LABELS.map((label) => (
            <button
              key={label}
              type="button"
              className="w-[172px] rounded bg-background-danger-bold px-8 py-5 text-base text-font-inverse duration-200 ease-in-out hover:bg-background-danger-bold-hovered active:bg-background-danger-bold-pressed"
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <h3 className="mt-24 font-primary-bold text-xl">Recent Breakdowns</h3>
    </div>
  );
};

const BUTTON_LABELS = ["Awesome", "Prepare"];

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => (
  <div className="mt-9">
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-base text-font-subtle">
        {label}
      </label>
      <span className="text-icon" aria-hidden="true">
        <AiOutlineInfoCircle size={18} />
      </span>
    </div>
    <input
      id={id}
      name={id}
      type="text"
      placeholder={placeholder}
      className="mt-6 box-border w-full rounded border-none bg-background-input px-4 py-5 text-base outline outline-2 outline-border-input duration-200 ease-in-out placeholder:font-primary-light placeholder:text-font-subtlest hover:bg-background-input-hovered focus:bg-background-input-pressed focus:outline-border-brand"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}
