/**
 * Static reproduction of the "UI magician Agent" panel from the Figma frame
 * `Test Page - Simple (FOR TESTING)` — a smoke test, not a shipped feature.
 *
 * Self-contained: no props, no state, no interactivity. Geometry and colours
 * come from the frame's extracted style guide rather than the repo's semantic
 * tokens, because that design's palette has no equivalent among the five
 * themes.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] overflow-auto bg-[#000000] p-5 font-primary-bold"
    >
      {/* Panel header */}
      <div className="flex items-start justify-between">
        <h2 className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <img
          src="/images/test-card/settings.png"
          alt="Settings"
          width={14}
          height={16}
        />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-2">
        <img
          src="/images/test-card/chevron-collapse.png"
          alt=""
          width={8}
          height={5}
        />
        <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design section */}
      <div className="mt-[77px] flex items-center gap-2">
        <img
          src="/images/test-card/chevron-section.png"
          alt=""
          width={12}
          height={8}
        />
        <h3 className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      <div className="mt-7">
        <FieldLabel
          label="Personal Access Token"
          icon="/images/test-card/info.png"
          iconAlt="More information about the personal access token"
        />
      </div>
      <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] px-[19px]">
        <span className="text-[11.5px] leading-[14px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      <div className="mt-[11px]">
        <FieldLabel
          label="Design URL"
          icon="/images/test-card/info-url.png"
          iconAlt="More information about the design URL"
        />
      </div>
      <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-5">
        <span className="text-[10.5px] leading-[13px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      <div className="mt-[22px] flex justify-center gap-4">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      <h3 className="mt-[47px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const FieldLabel = ({ label, icon, iconAlt }: FieldLabelProps): JSX.Element => (
  <div className="flex items-center gap-2">
    <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
      {label}
    </span>
    <img src={icon} alt={iconAlt} width={15} height={15} />
  </div>
);

const ActionButton = ({ children }: ActionButtonProps): JSX.Element => (
  <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17]">
    <span className="text-[11.5px] leading-[14px] text-[#8c8078]">
      {children}
    </span>
  </div>
);

interface FieldLabelProps {
  label: string;
  icon: string;
  iconAlt: string;
}

interface ActionButtonProps {
  children: string;
}
