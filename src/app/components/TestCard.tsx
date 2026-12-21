import { FaCog, FaChevronUp, FaInfoCircle } from "react-icons/fa";

/**
 * Smoke-test component: a static, presentational approximation of the "UI magician
 * Agent" panel from the Figma frame at `task/attachments/1/1-figma.png` (tokens in
 * `1-figma/style.md`).
 *
 * It is not wired into the app — nothing imports it, it takes no props and holds no
 * state. The two fields and the two button boxes are rendered as plain elements rather
 * than as controls, because there is no behaviour behind them and nothing here should
 * look clickable.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#0d0d0d] px-5 py-5"
  >
    <header className="flex items-center justify-between text-[#b5b5b5]">
      <h1 className="font-primary-bold text-[13.5px] leading-4">
        UI magician Agent
      </h1>
      <FaCog aria-hidden size={16} className="shrink-0" />
    </header>

    <div className="mt-4 flex items-center gap-2.5 text-[#8b9291]">
      <FaChevronUp aria-hidden size={10} className="shrink-0" />
      <p className="truncate text-[11.5px] leading-[14px]">
        From entire frame to a singl...
      </p>
    </div>

    <div className="-mx-5 mt-2.5 h-px shrink-0 bg-white/10" />

    <h2 className="mt-16 flex items-center gap-2 font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
      <FaChevronUp aria-hidden size={14} className="shrink-0" />
      Add New Design
    </h2>

    {FIELDS.map((field) => (
      <Field key={field.label} {...field} />
    ))}

    <div className="mt-6 flex gap-[17px] pl-6">
      {ACTIONS.map((action) => (
        <div
          key={action}
          className="flex h-9 w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          {action}
        </div>
      ))}
    </div>

    <h2 className="mt-12 font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const Field = ({ label, value }: FieldProps): JSX.Element => (
  <>
    <div className="mt-7 flex items-center gap-3 text-[#a4a4a3]">
      <span className="text-[11.5px] leading-[14px]">{label}</span>
      <FaInfoCircle aria-hidden size={15} className="shrink-0" />
    </div>
    <p className="mt-3 flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px] text-[11.5px] text-[#737470]">
      {value}
    </p>
  </>
);

interface FieldProps {
  label: string;
  value: string;
}

const FIELDS: FieldProps[] = [
  { label: "Personal Access Token", value: "figd_xxxxxxxxxxxxxxxxxx" },
  { label: "Design URL", value: "https://www.figma.com/file/:" },
];

const ACTIONS: string[] = ["Awesome", "Prepare"];
