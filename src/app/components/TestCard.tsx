import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const PANEL_BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[1016px] w-[508px] flex-col bg-[#1e1e1e] px-10 py-10 font-primary text-[#c8c8c8]"
  >
    <header className="flex items-start justify-between gap-4">
      <h1 className="font-primary-bold text-xl">UI magician Agent</h1>
      <FiSettings
        aria-label="Settings"
        className="shrink-0"
        role="img"
        size={28}
      />
    </header>

    <div className="mt-8 flex items-center gap-4">
      <FiChevronUp aria-hidden="true" className="shrink-0" size={22} />
      <span className="text-lg">From entire frame to a singl...</span>
    </div>

    <h2 className="mt-32 flex items-center gap-3 font-primary-bold text-2xl">
      <FiChevronUp aria-hidden="true" className="shrink-0" size={24} />
      Add New Design
    </h2>

    <DesignField
      id="test-card-personal-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxxxxxxxx"
    />

    <DesignField
      id="test-card-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/"
    />

    <div className="mt-12 flex gap-9">
      {PANEL_BUTTON_LABELS.map((label) => (
        <button
          key={label}
          className="h-[76px] w-[170px] rounded bg-[#8b3a12] text-[17px] text-[#a8a29e]"
          type="button"
        >
          {label}
        </button>
      ))}
    </div>

    <h2 className="mt-24 font-primary-bold text-xl">Recent Breakdowns</h2>
  </div>
);

const DesignField = ({
  id,
  label,
  placeholder,
}: DesignFieldProps): JSX.Element => (
  <div className="mt-10">
    <div className="flex items-center gap-3">
      <label className="font-primary-bold text-lg" htmlFor={id}>
        {label}
      </label>
      <FiInfo aria-label={`About ${label}`} className="shrink-0" role="img" size={22} />
    </div>
    <input
      className="mt-3 w-full rounded border border-[#8a8a8a] bg-[#2b2b2b] px-6 py-6 text-[17px] text-[#c8c8c8] placeholder:text-[#8a8a8a]"
      id={id}
      name={id}
      placeholder={placeholder}
      type="text"
    />
  </div>
);

interface DesignFieldProps {
  id: string;
  label: string;
  placeholder: string;
}
