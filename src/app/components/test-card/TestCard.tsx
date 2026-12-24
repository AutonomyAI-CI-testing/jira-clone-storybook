/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Self-contained on purpose: it takes no props and uses the frame's own
 * colours and type sizes as arbitrary Tailwind values, because that palette
 * sits outside this app's semantic token system.
 */

interface ChevronProps {
  width: number;
  className?: string;
}

/** The small up-chevron used by the collapse row and the section heading. */
const Chevron = ({ width, className = "" }: ChevronProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height={width * 0.62}
    viewBox="0 0 10 6"
    width={width}
  >
    <path
      d="M1 5L5 1L9 5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

/** The circled "i" that sits beside each field label. */
const InfoMark = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="15"
    viewBox="0 0 15 15"
    width="15"
  >
    <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M7.5 6.9V11"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
    <circle cx="7.5" cy="4.4" fill="currentColor" r="0.9" />
  </svg>
);

/** The settings gear in the header. */
const GearIcon = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    height="16"
    viewBox="0 0 24 24"
    width="14"
  >
    <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58ZM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Z" />
  </svg>
);

const FIELD_CLASS =
  "mt-3 h-9 w-full border-2 bg-[#272822] pl-[19px] pr-2 text-[11.5px] outline-none";

export const TestCard = () => (
  <div
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
    id="testElem"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] font-primary-bold text-[#B5B5B5]">
        UI magician Agent
      </span>
      <GearIcon className="text-[#B5B5B5]" />
    </div>

    <div className="mt-5 flex items-center gap-2">
      <Chevron className="text-[#B5B5B5]" width={8} />
      <span className="text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[83px] flex items-center gap-1.5 pl-1.5">
      <Chevron className="text-[#B2B2B1]" width={12} />
      <span className="text-[13.5px] leading-[16.34px] font-primary-bold text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <label
        className="text-[11.5px] leading-[13.92px] text-[#A4A4A3]"
        htmlFor="test-card-access-token"
      >
        Personal Access Token
      </label>
      <InfoMark className="text-[#A4A4A3]" />
    </div>
    <input
      className={`${FIELD_CLASS} border-[#A5ADAD] text-[#737470] placeholder:text-[#737470]`}
      id="test-card-access-token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      readOnly
      type="text"
    />

    <div className="mt-3 flex items-center gap-2">
      <label
        className="text-[11.5px] leading-[13.92px] text-[#A3A3A2]"
        htmlFor="test-card-design-url"
      >
        Design URL
      </label>
      <InfoMark className="text-[#A3A3A2]" />
    </div>
    <input
      className={`${FIELD_CLASS} h-[37px] border-[#929291] text-[10.5px] text-[#71726E] placeholder:text-[#71726E]`}
      id="test-card-design-url"
      placeholder="https://www.figma.com/file/:"
      readOnly
      type="text"
    />

    <div className="mt-6 flex gap-4 pl-6">
      <button
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
        type="button"
      >
        Awesome
      </button>
      <button
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
        type="button"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[46px] text-[13.5px] leading-[16.34px] font-primary-bold text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);
