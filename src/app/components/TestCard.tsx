import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

import { Button } from "@app/components/button";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[var(--DarkNeutral-100)] p-5 text-xs text-[var(--Neutral400)]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-sm">UI magician Agent</span>
      <FaCog aria-hidden size={16} />
    </div>

    <div className="mt-4 flex items-center gap-2 text-[var(--Neutral500)]">
      <FaChevronUp aria-hidden size={10} />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <FaChevronUp aria-hidden size={12} />
      <span className="font-primary-bold text-sm">Add New Design</span>
    </div>

    <Field label="Personal Access Token" value="figd_xxxxxxxxxxxxxxxxxx" />
    <Field label="Design URL" value="https://www.figma.com/file/:" />

    <div className="mt-6 flex gap-4">
      <Button color="warning">Awesome</Button>
      <Button color="warning">Prepare</Button>
    </div>

    <div className="mt-12 font-primary-bold text-sm">Recent Breakdowns</div>
  </div>
);

const Field = ({ label, value }: FieldProps): JSX.Element => (
  <div className="mt-6">
    <div className="flex items-center gap-2 text-[var(--Neutral500)]">
      <span>{label}</span>
      <FaInfoCircle aria-hidden size={15} />
    </div>
    <div className="mt-1.5 flex h-9 items-center border border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-2.5 text-[var(--Neutral700)]">
      {value}
    </div>
  </div>
);

interface FieldProps {
  label: string;
  value: string;
}
