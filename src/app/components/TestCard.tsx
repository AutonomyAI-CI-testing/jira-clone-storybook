import cx from "classix";
import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * Smoke-test component: a static recreation of the "UI magician Agent" Figma
 * frame. It takes no props, holds no state and is wired to nothing.
 *
 * Colours and sizes are the frame's own values, used as Tailwind arbitrary
 * values because the design's dark/rust palette has no counterpart in the
 * app's semantic token vocabulary.
 */

type FieldKind = "token" | "url";

interface FieldStyle {
  wrapper: string;
  label: string;
  input: string;
}

const FIELD_STYLES: Record<FieldKind, FieldStyle> = {
  token: {
    wrapper: "mt-[28px]",
    label: "text-[#a4a4a3]",
    input:
      "border border-[#a5adad] text-[11.5px] text-[#737470] placeholder:text-[#737470]",
  },
  url: {
    wrapper: "mt-[11px]",
    label: "text-[#a3a3a2]",
    input:
      "border-2 border-[#929291] text-[10.5px] text-[#71726e] placeholder:text-[#71726e]",
  },
};

const BUTTON_LABELS = ["Awesome", "Prepare"];

const Field = ({ id, kind, label, placeholder }: FieldProps): JSX.Element => {
  const styles = FIELD_STYLES[kind];

  return (
    <div className={styles.wrapper}>
      <div className={cx("flex items-center gap-2 text-[11.5px]", styles.label)}>
        <label htmlFor={id}>{label}</label>
        <HiOutlineInformationCircle
          size={15}
          role="img"
          aria-label={`More information about ${label}`}
          className="shrink-0"
        />
      </div>
      <input
        id={id}
        type="text"
        readOnly
        placeholder={placeholder}
        className={cx("mt-3 h-9 w-full bg-[#272822] px-5", styles.input)}
      />
    </div>
  );
};

interface FieldProps {
  id: string;
  kind: FieldKind;
  label: string;
  placeholder: string;
}

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1e1e1e] px-5 py-5 font-primary-bold text-[13.5px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="flex shrink-0 cursor-pointer items-center"
      >
        <HiOutlineCog size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[11.5px] text-[#8b9291]">
      <HiOutlineChevronUp size={8} className="shrink-0" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#b2b2b1]">
      <HiOutlineChevronUp size={12} className="shrink-0" />
      <span>Add New Design</span>
    </div>

    <Field
      id="personal-access-token"
      kind="token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />

    <Field
      id="design-url"
      kind="url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
    />

    <div className="mt-[21px] flex gap-4">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <p className="mt-[48px] text-[#b0b0b0]">Recent Breakdowns</p>
  </div>
);

export default TestCard;
