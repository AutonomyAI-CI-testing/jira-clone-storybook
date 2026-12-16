import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface p-5 font-primary text-font"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-sm">UI magician Agent</span>
      <button
        type="button"
        aria-label="Agent settings"
        className="rounded-full text-icon-subtle flex-center hover:text-icon"
      >
        <FaCog size={14} />
      </button>
    </div>

    {/* Collapsible summary */}
    <div className="mt-5 flex items-center gap-2">
      <FaChevronUp size={10} className="shrink-0 text-icon-subtle" />
      <span className="truncate text-xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[55px] flex items-center gap-2">
      <FaChevronUp size={12} className="text-icon-subtle" />
      <h2 className="font-primary-bold text-sm">Add New Design</h2>
    </div>

    {/* Personal Access Token */}
    <div className="mt-6 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <label htmlFor="test-card-token" className="text-xs text-font-subtle">
          Personal Access Token
        </label>
        <FaInfoCircle size={13} className="text-icon-subtle" />
      </div>
      <input
        id="test-card-token"
        name="personalAccessToken"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="h-[36px] w-full rounded border border-border-bold bg-background-input px-3 text-xs text-font placeholder:text-font-subtlest"
      />
    </div>

    {/* Design URL */}
    <div className="mt-3 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <label htmlFor="test-card-url" className="text-xs text-font-subtle">
          Design URL
        </label>
        <FaInfoCircle size={13} className="text-icon-subtle" />
      </div>
      <input
        id="test-card-url"
        name="designUrl"
        type="url"
        placeholder="https://www.figma.com/file/:"
        className="h-[37px] w-full rounded border-2 border-border-bold bg-background-input px-3 text-xs text-font placeholder:text-font-subtlest"
      />
    </div>

    {/* Actions */}
    <div className="mt-6 flex items-center gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-background-brand-bold font-primary-bold text-xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-background-brand-bold font-primary-bold text-xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <h2 className="mt-12 font-primary-bold text-sm">Recent Breakdowns</h2>
  </div>
);
