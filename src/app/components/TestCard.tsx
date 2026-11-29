import { HiOutlineInformationCircle } from "react-icons/hi2";
import { IoSettingsOutline } from "react-icons/io5";
import { RiArrowUpSLine } from "react-icons/ri";

// Smoke-test component: reproduces the attached Figma panel as-is.
// Self-contained on purpose — no props, no state, no data.
// The panel's dark palette is outside the product's semantic token map, so the
// frame's own values are used as literals and the component looks the same under
// every theme.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1e1e1e] px-5 py-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16px] font-primary-bold">
          UI magician Agent
        </span>
        <IoSettingsOutline
          role="img"
          aria-label="Settings"
          className="h-4 w-4 shrink-0"
        />
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11.5px] leading-[14px] text-[#8b9291]">
        <RiArrowUpSLine aria-hidden="true" className="h-3 w-3 shrink-0" />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-2 text-[13.5px] leading-[16px] text-[#b2b2b1]">
        <RiArrowUpSLine aria-hidden="true" className="h-3 w-3 shrink-0" />
        <span className="font-primary-bold">Add New Design</span>
      </div>

      <div className="mt-7 flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a4a4a3]">
        <label htmlFor="test-card-access-token">Personal Access Token</label>
        <HiOutlineInformationCircle
          role="img"
          aria-label="More information"
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>

      <input
        id="test-card-access-token"
        readOnly
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-[36px] w-full rounded-none border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] outline-none"
      />

      <div className="mt-3 flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a3a3a2]">
        <label htmlFor="test-card-design-url">Design URL</label>
        <HiOutlineInformationCircle
          role="img"
          aria-label="More information"
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>

      <input
        id="test-card-design-url"
        readOnly
        defaultValue="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[13px] text-[#71726e] outline-none"
      />

      <div className="mt-6 flex items-center justify-end gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] text-[13.5px] leading-[16px] font-primary-bold text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};
