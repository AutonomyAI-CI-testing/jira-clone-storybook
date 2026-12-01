import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

// NOTE: the frame's rust-orange button fill has no semantic token in this design
// system, so it is kept as a literal here on purpose. Everything else paints with
// the repo's tokens.
const buttonClassName =
  "cursor-pointer rounded-md bg-[#a9491f] px-8 py-5 text-lg text-font-subtle hover:bg-[#8f3d19] active:bg-[#7a3415] focus-visible:outline-2 focus-visible:outline-border-brand";

const inputClassName =
  "mt-4 w-full rounded border border-border-input bg-background-input px-9 py-5 text-lg text-font placeholder:text-font-subtlest focus-visible:outline-2 focus-visible:outline-border-brand";

const InfoHint = ({ label }: InfoHintProps): JSX.Element => (
  <span className="shrink-0 text-font-subtle">
    <HiOutlineInformationCircle size={22} role="img" aria-label={label} />
  </span>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[508px] bg-elevation-surface-sunken px-9 py-10 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-2xl">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className="cursor-pointer rounded-full p-1 text-icon hover:bg-background-neutral-hovered active:bg-background-neutral-pressed"
      >
        <HiOutlineCog size={26} aria-hidden />
      </button>
    </div>

    <div className="mt-6 flex items-center gap-2 text-xl text-font-subtle">
      <HiChevronUp size={22} aria-hidden className="shrink-0" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="h-[150px]" />

    <div className="flex items-center gap-2">
      <HiChevronUp size={26} aria-hidden className="shrink-0" />
      <h3 className="font-primary-bold text-2xl">Add New Design</h3>
    </div>

    <div className="mt-10">
      <div className="flex items-center gap-3">
        <label htmlFor="personal-access-token" className="text-lg">
          Personal Access Token
        </label>
        <InfoHint label="Where to find your personal access token" />
      </div>
      <input
        id="personal-access-token"
        name="personalAccessToken"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
        className={inputClassName}
      />
    </div>

    <div className="mt-8">
      <div className="flex items-center gap-3">
        <label htmlFor="design-url" className="text-lg">
          Design URL
        </label>
        <InfoHint label="Where to paste the Figma design link" />
      </div>
      <input
        id="design-url"
        name="designUrl"
        placeholder="https://www.figma.com/file/"
        className={inputClassName}
      />
    </div>

    <div className="mt-12 flex gap-8">
      <button type="button" className={buttonClassName}>
        Awesome
      </button>
      <button type="button" className={buttonClassName}>
        Prepare
      </button>
    </div>

    <h3 className="mt-24 font-primary-bold text-2xl">Recent Breakdowns</h3>
  </div>
);

interface InfoHintProps {
  label: string;
}
