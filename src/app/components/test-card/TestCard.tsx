/**
 * TestCard — smoke-test rendering of the "UI magician Agent" Figma frame
 * (node 2-2 of `Test Page - Simple (FOR TESTING)`).
 *
 * Self-contained: no props, no imports. Layout is Tailwind utilities only and
 * the frame's own dark palette is written as arbitrary values. Spacing, colour
 * and typography are deliberately approximate — this is a render smoke test,
 * not a fidelity pass.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 font-['Inter',sans-serif] text-white"
    >
      {/* Title bar strip (Background.png) */}
      <div className="-mx-5 h-[9px] bg-[#141414]" />

      {/* Title row */}
      <div className="flex items-center justify-between pt-[11px]">
        <span className="text-[13.5px] leading-[16.34px] font-semibold text-[#b5b5b5]">
          UI magician Agent
        </span>
        <svg
          width="14"
          height="16"
          viewBox="0 0 14 16"
          fill="none"
          stroke="#b5b5b5"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <circle cx="7" cy="7" r="3" />
          <circle cx="7" cy="7" r="5.6" />
          <path d="M7 0.4v2M7 11.6v2M0.4 7h2M11.6 7h2" />
        </svg>
      </div>

      {/* Collapsible summary row */}
      <div className="mt-[18px] flex items-center gap-2">
        <svg
          width="8"
          height="5"
          viewBox="0 0 8 5"
          fill="none"
          stroke="#8b9291"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M0.5 4.5L4 1L7.5 4.5" />
        </svg>
        <span className="text-[11.5px] leading-[13.92px] font-semibold text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[75px] flex items-center gap-2">
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          stroke="#b2b2b1"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M1 7L6 1.6L11 7" />
        </svg>
        <span className="text-[13.5px] leading-[16.34px] font-semibold text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-2">
        <span className="text-[11.5px] leading-[13.92px] font-semibold text-[#a4a4a3]">
          Personal Access Token
        </span>
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          stroke="#a4a4a3"
          strokeWidth="1.1"
          aria-hidden="true"
        >
          <circle cx="7.5" cy="7.5" r="6.7" />
          <path d="M7.5 6.6v4" />
          <circle cx="7.5" cy="4.4" r="0.6" fill="#a4a4a3" />
        </svg>
      </div>
      <div className="mt-[9px] flex h-[39px] items-center border border-[#a5adad] bg-[#272822] px-[19px]">
        <span className="text-[11.5px] leading-[13.92px] font-semibold text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL */}
      <div className="mt-[16px] flex items-center gap-2">
        <span className="text-[11.5px] leading-[13.92px] font-semibold text-[#a3a3a2]">
          Design URL
        </span>
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          stroke="#a3a3a2"
          strokeWidth="1.1"
          aria-hidden="true"
        >
          <circle cx="7.5" cy="7.5" r="6.7" />
          <path d="M7.5 6.6v4" />
          <circle cx="7.5" cy="4.4" r="0.6" fill="#a3a3a2" />
        </svg>
      </div>
      <div className="mt-[9px] flex h-[41px] items-center border-2 border-[#929291] bg-[#272822] px-[20px]">
        <span className="text-[10.5px] leading-[12.71px] font-semibold text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Button pair */}
      <div className="mt-[19px] flex items-center gap-[15px]">
        <button
          type="button"
          className="rounded-[4px] bg-[#843a17] px-[16px] py-[10px] text-[11.5px] leading-[13.92px] font-semibold text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="rounded-[4px] bg-[#843a17] px-[16px] py-[10px] text-[11.5px] leading-[13.92px] font-semibold text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-[45px] pb-5 text-[13.5px] leading-[16.34px] font-semibold text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};
