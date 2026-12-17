/**
 * TestCard — a static, self-contained reproduction of the "UI magician Agent"
 * Figma frame (a smoke test for the design-to-component path).
 *
 * It takes no props, holds no state and is wired into nothing: the fields are
 * read-only placeholders and the buttons do nothing. Colours and spacing are
 * pinned to the frame's own values rather than the app's theme tokens, because
 * the point of the component is to look like the design.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5"
  >
    <header className="flex items-center justify-between">
      <h1 className="text-xs font-primary-bold text-[#B5B5B5]">
        UI magician Agent
      </h1>
      <img
        src="/images/test-card/gear.png"
        alt="Agent settings"
        width={14}
        height={16}
      />
    </header>

    <div className="mt-[18px] flex items-center gap-2">
      <img src="/images/test-card/chevron-up-small.png" alt="" width={8} height={5} />
      <span className="min-w-0 flex-1 truncate text-2xs font-primary text-[#8B9291]">
        From entire frame to a single component
      </span>
    </div>

    <section className="mt-[76px]">
      <div className="flex items-center gap-2">
        <img src="/images/test-card/chevron-up.png" alt="" width={12} height={8} />
        <h2 className="text-xs font-primary-bold text-[#B2B2B1]">
          Add New Design
        </h2>
      </div>

      <div className="mt-[28px]">
        <div className="flex items-center gap-1">
          <span className="text-2xs font-primary text-[#A4A4A3]">
            Personal Access Token
          </span>
          <img src="/images/test-card/info.png" alt="" width={15} height={15} />
        </div>
        <input
          type="text"
          readOnly
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          aria-label="Personal Access Token"
          className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-2xs font-primary text-[#737470] outline-none placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-1">
          <span className="text-2xs font-primary text-[#A3A3A2]">
            Design URL
          </span>
          <img
            src="/images/test-card/info-circle.png"
            alt=""
            width={15}
            height={15}
          />
        </div>
        <input
          type="text"
          readOnly
          placeholder="https://www.figma.com/file/:"
          aria-label="Design URL"
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-2xs font-primary text-[#71726E] outline-none placeholder:text-[#71726E]"
        />
      </div>

      <div className="ml-6 mt-[22px] flex gap-4">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs font-primary text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs font-primary text-[#8C8078]"
        >
          Prepare
        </button>
      </div>
    </section>

    <h2 className="mt-[46px] text-xs font-primary-bold text-[#B0B0B0]">
      Recent Breakdowns
    </h2>
  </div>
);
