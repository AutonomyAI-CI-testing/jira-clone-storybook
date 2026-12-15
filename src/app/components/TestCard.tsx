import cx from "classix";
import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

import { Button } from "@app/components/button/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark w-[254px] bg-elevation-surface-sunken px-5 py-6 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-2xs">UI magician Agent</span>
      <HiOutlineCog size={16} className="shrink-0 text-icon-subtle" />
    </div>

    <div className="mt-3 flex items-center gap-2">
      <HiOutlineChevronUp size={14} className="shrink-0 text-icon-subtle" />
      <span className="min-w-0 truncate text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-16 flex items-center gap-2">
      <HiOutlineChevronUp size={14} className="shrink-0 text-icon-subtle" />
      <span className="font-primary-bold text-2xs text-font-subtle">
        Add New Design
      </span>
    </div>

    <Field label="Personal Access Token" value="figd_xxxxxxxxxxxxxxxxxx" />

    <Field
      label="Design URL"
      value="https://www.figma.com/file/:"
      emphasized
    />

    <div className="mt-5 flex justify-center gap-4">
      <Button type="button" className="h-[37px] w-[85px] text-2xs">
        Awesome
      </Button>
      <Button type="button" className="h-[37px] w-[85px] text-2xs">
        Prepare
      </Button>
    </div>

    <p className="mt-12 font-primary-bold text-2xs">Recent Breakdowns</p>
  </div>
);

const Field = ({ label, value, emphasized = false }: FieldProps): JSX.Element => (
  <div className="mt-5">
    <div className="flex items-center gap-1.5">
      <span className="font-primary-bold text-2xs text-font-subtle">{label}</span>
      <HiOutlineInformationCircle size={15} className="shrink-0 text-icon-subtle" />
    </div>
    <div
      className={cx(
        "mt-2 flex h-9 items-center rounded bg-elevation-surface-raised px-3",
        emphasized ? "border-2 border-border-bold" : "border border-border"
      )}
    >
      <span className="min-w-0 truncate text-2xs text-font-subtlest">{value}</span>
    </div>
  </div>
);

interface FieldProps {
  label: string;
  value: string;
  emphasized?: boolean;
}
