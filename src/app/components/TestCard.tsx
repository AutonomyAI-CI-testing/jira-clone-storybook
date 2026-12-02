import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "@app/components/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark w-[508px] max-w-full bg-elevation-surface p-6 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-black text-2xl">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Agent settings"
        className="flex cursor-pointer items-center justify-center rounded-full p-1 text-icon hover:bg-background-neutral hover:text-icon-brand"
      >
        <FiSettings size={24} />
      </button>
    </div>

    <div className="mt-8 flex items-center gap-3 text-font-subtle">
      <FiChevronUp size={20} className="shrink-0" />
      <span className="truncate font-primary-light text-base">
        From entire frame to a single component
      </span>
    </div>

    <section className="mt-16">
      <div className="flex items-center gap-3">
        <FiChevronUp size={24} className="shrink-0" />
        <h3 className="font-primary-black text-2xl">Add New Design</h3>
      </div>

      <div className="mt-8">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testcard-personal-access-token"
            className="font-primary-light text-base"
          >
            Personal Access Token
          </label>
          <FiInfo
            size={18}
            aria-label="Where to find your personal access token"
            className="shrink-0 text-icon-subtle"
          />
        </div>
        <input
          id="testcard-personal-access-token"
          name="personalAccessToken"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxxxx"
          className="mt-2 w-full rounded bg-background-input px-3 py-2.5 font-primary-light text-base text-font outline outline-2 outline-border-bold placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testcard-design-url"
            className="font-primary-light text-base"
          >
            Design URL
          </label>
          <FiInfo
            size={18}
            aria-label="Which Figma link to paste"
            className="shrink-0 text-icon-subtle"
          />
        </div>
        <input
          id="testcard-design-url"
          name="designUrl"
          type="url"
          placeholder="https://www.figma.com/file/"
          className="mt-2 w-full rounded bg-background-input px-3 py-2.5 font-primary-light text-base text-font outline outline-2 outline-border-bold placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-10 flex gap-6">
        <Button color="warning" variant="contained" size="lg">
          Awesome
        </Button>
        <Button color="warning" variant="contained" size="lg">
          Prepare
        </Button>
      </div>
    </section>

    <h3 className="mt-16 font-primary-black text-2xl">Recent Breakdowns</h3>
  </div>
);
