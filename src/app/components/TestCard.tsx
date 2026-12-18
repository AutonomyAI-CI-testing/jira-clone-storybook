/**
 * TestCard — smoke-test rendering of the Figma "UI magician Agent" frame
 * (254x508). Takes no props and holds no state; every value below is taken
 * from the frame's extracted style guide and approximated where the repo has
 * no matching token.
 */

const PANEL_WIDTH = "w-[254px]";
const PANEL_HEIGHT = "h-[508px]";
const FIELD_WIDTH = "w-[211px]";

/** Off-system colours from the frame's style guide. The repo declares no
 *  token within range of any of these, so they are literals by design. */
const PANEL_BG = "bg-black";
const FIELD_BG = "bg-[#272822]";
const BUTTON_BG = "bg-[#843a17]";

export const TestCard = () => (
  <div
    id="testElem"
    className={`flex ${PANEL_HEIGHT} ${PANEL_WIDTH} ${PANEL_BG} flex-col px-5 font-primary text-white`}
  >
    <header className="mt-5 flex items-center justify-between">
      <span className="text-[13.5px] font-semibold leading-none text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearIcon />
    </header>

    <button
      type="button"
      className="mt-5 flex items-center gap-[9px] text-left"
    >
      <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] font-semibold leading-none text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </button>

    <div className="mt-[79px] flex items-center gap-[5px]">
      <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <h2 className="text-[13.5px] font-semibold leading-none text-[#b2b2b1]">
        Add New Design
      </h2>
    </div>

    <LabelledField
      className="mt-[30px]"
      label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      fieldClassName={`${FIELD_WIDTH} h-9 ${FIELD_BG} border border-[#a5adad]`}
      valueClassName="text-[11.5px] text-[#737470]"
    />

    <LabelledField
      className="mt-[13px]"
      label="Design URL"
      value="https://www.figma.com/file/"
      fieldClassName={`${FIELD_WIDTH} h-[37px] ${FIELD_BG} border-2 border-[#929291]`}
      valueClassName="text-[10.5px] text-[#71726e]"
    />

    <div className="mt-[22px] flex items-center gap-[17px] pl-6">
      <PanelButton>Awesome</PanelButton>
      <PanelButton>Prepare</PanelButton>
    </div>

    <h2 className="mt-[47px] text-[13.5px] font-semibold leading-none text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const LabelledField = (props: LabelledFieldProps) => {
  const { className, label, value, fieldClassName, valueClassName } = props;

  return (
    <div className={className}>
      <div className="flex items-center gap-5">
        <span className="text-[11.5px] font-semibold leading-none text-[#a4a4a3]">
          {label}
        </span>
        <InfoIcon />
      </div>
      <div
        className={`mt-3.5 flex items-center px-[19px] ${fieldClassName}`}
      >
        <span className={`truncate font-semibold leading-none ${valueClassName}`}>
          {value}
        </span>
      </div>
    </div>
  );
};

interface LabelledFieldProps {
  className?: string;
  label: string;
  value: string;
  fieldClassName: string;
  valueClassName: string;
}

const PanelButton = (props: { children: string }) => (
  <button
    type="button"
    className={`flex h-[37px] w-[85px] items-center justify-center rounded p-2.5 text-[11.5px] font-semibold leading-none text-[#8c8078] ${BUTTON_BG}`}
  >
    {props.children}
  </button>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    className="h-4 w-[14px] shrink-0 text-[#b5b5b5]"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M19.14 12.94a7.5 7.5 0 0 0 0-1.88l2.03-1.58a.5.5 0 0 0 .12-.62l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.4 7.4 0 0 0-1.62-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54c-.58.24-1.12.55-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.86a.5.5 0 0 0 .12.62l2.03 1.58a7.5 7.5 0 0 0 0 1.88l-2.03 1.58a.5.5 0 0 0-.12.62l1.92 3.32c.12.22.38.3.6.22l2.39-.96c.5.39 1.04.7 1.62.94l.36 2.54c.04.24.25.42.5.42h3.84c.25 0 .46-.18.5-.42l.36-2.54c.58-.24 1.12-.55 1.62-.94l2.39.96c.22.08.48 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.62l-2.03-1.58ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z" />
  </svg>
);

const ChevronUpIcon = (props: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={props.className}
    fill="currentColor"
    viewBox="0 0 12 8"
  >
    <path d="M6 0 12 8H0z" />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7v4" strokeLinecap="round" />
    <circle cx="8" cy="4.6" fill="currentColor" r="0.9" stroke="none" />
  </svg>
);
