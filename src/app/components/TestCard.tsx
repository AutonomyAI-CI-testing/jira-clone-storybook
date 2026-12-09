import { Button } from "@app/components/button/button";

const icons = {
  gear: "/images/test-card/gear.png",
  info: "/images/test-card/info.png",
  chevron: "/images/test-card/chevron-up.png",
  chevronLarge: "/images/test-card/chevron-up-lg.png",
};

/**
 * Static card reproduced from a Figma frame. It takes no props and has no
 * behaviour: the field boxes are placeholders and the icons are decorative.
 * It scopes the `dark` theme class to itself so its tokens resolve to the dark
 * palette whatever theme the page around it uses.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="dark flex w-64 flex-col bg-black px-5 py-5 text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-font-subtle">
        UI magician Agent
      </span>
      <img src={icons.gear} alt="" aria-hidden className="h-4 w-4" />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <img src={icons.chevron} alt="" aria-hidden className="h-[5px] w-2" />
      <span className="font-primary text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <img src={icons.chevronLarge} alt="" aria-hidden className="h-2 w-3" />
      <span className="font-primary-bold text-xs text-font-subtle">
        Add New Design
      </span>
    </div>

    <Field label="Personal Access Token" value="figd_xxxxxxxxxxxxxxxxxx" />
    <Field label="Design URL" value="https://www.figma.com/file/:" />

    <div className="mt-10 flex gap-3">
      <Button
        color="warning"
        className="w-20 justify-center font-primary-bold text-2xs"
      >
        Awesome
      </Button>
      <Button
        color="warning"
        className="w-20 justify-center font-primary-bold text-2xs"
      >
        Prepare
      </Button>
    </div>

    <span className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({ label, value }: FieldProps) => (
  <div className="mt-6">
    <div className="mb-2 flex items-center gap-2">
      <span className="font-primary text-2xs text-font-subtle">{label}</span>
      <img src={icons.info} alt="" aria-hidden className="h-4 w-4" />
    </div>
    <div className="rounded-sm border border-border-bold bg-elevation-surface-overlay px-3 py-2 font-primary text-2xs text-font-subtlest">
      {value}
    </div>
  </div>
);

interface FieldProps {
  label: string;
  value: string;
}
