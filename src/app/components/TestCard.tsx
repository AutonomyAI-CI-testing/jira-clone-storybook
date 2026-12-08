import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * TestCard — a self-contained reproduction of the "UI magician Agent" Figma
 * frame. It is a smoke test for the design-to-component path: it takes no
 * props, holds no state and wires up no behaviour. Every coordinate below is
 * the frame's own value at 1x (the design is 254 x 508; the exported image is
 * a 2x render of it).
 */

const PANEL_CLASS_NAME =
  "relative h-[508px] w-[254px] overflow-hidden bg-[#000000] font-primary-bold";

const TITLE_CLASS_NAME =
  "absolute left-[20px] top-[20px] text-[13.5px] leading-[16.34px] text-[#b5b5b5]";

const SETTINGS_CLASS_NAME =
  "absolute left-[216px] top-[20px] flex h-[16px] w-[14px] items-center justify-center text-[#b5b5b5]";

const COLLAPSE_ICON_CLASS_NAME = "absolute left-[23px] top-[57px] text-[#8b9291]";

const COLLAPSE_LABEL_CLASS_NAME =
  "absolute left-[40px] top-[54px] w-[190px] truncate text-[11.5px] leading-[13.92px] text-[#8b9291]";

const SECTION_ICON_CLASS_NAME = "absolute left-[26px] top-[150px] text-[#b2b2b1]";

const SECTION_TITLE_CLASS_NAME =
  "absolute left-[43px] top-[145px] text-[13.5px] leading-[16.34px] text-[#b2b2b1]";

const FOOTER_TITLE_CLASS_NAME =
  "absolute left-[20px] top-[430px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]";

interface FieldSpec {
  label: string;
  placeholder: string;
  labelClassName: string;
  infoIconClassName: string;
  inputClassName: string;
}

const FIELDS: FieldSpec[] = [
  {
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    labelClassName:
      "absolute left-[20px] top-[189px] text-[11.5px] leading-[13.92px] text-[#a4a4a3]",
    infoIconClassName: "absolute left-[173px] top-[187px] text-[#a4a4a3]",
    inputClassName:
      "absolute left-[18px] top-[213px] h-[39px] w-[214px] border border-[#a5adad] bg-[#272822] pl-5 text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]",
  },
  {
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
    labelClassName:
      "absolute left-[20px] top-[262px] text-[11.5px] leading-[13.92px] text-[#a3a3a2]",
    infoIconClassName: "absolute left-[100px] top-[260px] text-[#a3a3a2]",
    inputClassName:
      "absolute left-[18px] top-[285px] h-[41px] w-[214px] border-2 border-[#929291] bg-[#272822] pl-5 text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]",
  },
];

interface ActionSpec {
  label: string;
  className: string;
}

const ACTION_CLASS_NAME =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

const ACTIONS: ActionSpec[] = [
  { label: "Awesome", className: `absolute left-[44px] top-[347px] ${ACTION_CLASS_NAME}` },
  { label: "Prepare", className: `absolute left-[146px] top-[346px] ${ACTION_CLASS_NAME}` },
];

export default function TestCard() {
  return (
    <div id="testElem" className={PANEL_CLASS_NAME}>
      <h2 className={TITLE_CLASS_NAME}>UI magician Agent</h2>
      <button type="button" aria-label="Settings" className={SETTINGS_CLASS_NAME}>
        <FiSettings size={16} aria-hidden="true" />
      </button>

      <FiChevronUp size={10} aria-hidden="true" className={COLLAPSE_ICON_CLASS_NAME} />
      <p className={COLLAPSE_LABEL_CLASS_NAME}>From entire frame to a singl...</p>

      <FiChevronUp size={12} aria-hidden="true" className={SECTION_ICON_CLASS_NAME} />
      <h3 className={SECTION_TITLE_CLASS_NAME}>Add New Design</h3>

      {FIELDS.map((field, index) => {
        const inputId = `testcard-field-${index}`;

        return (
          <div key={field.label}>
            <label htmlFor={inputId} className={field.labelClassName}>
              {field.label}
            </label>
            <FiInfo size={15} aria-hidden="true" className={field.infoIconClassName} />
            <input
              id={inputId}
              type="text"
              placeholder={field.placeholder}
              className={field.inputClassName}
            />
          </div>
        );
      })}

      {ACTIONS.map((action) => (
        <button key={action.label} type="button" className={action.className}>
          {action.label}
        </button>
      ))}

      <h3 className={FOOTER_TITLE_CLASS_NAME}>Recent Breakdowns</h3>
    </div>
  );
}
