import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page, outside the main layout: no header, no sidebar.
export default function FeiRoute(): JSX.Element {
  return (
    <div className="flex h-full w-full flex-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}
