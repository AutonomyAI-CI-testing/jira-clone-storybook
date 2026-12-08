import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: a plain white canvas with a single centered word.
// It sits outside the main layout on purpose, so no header or sidebar
// is rendered around it.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-6xl text-black">Fei</h1>
    </div>
  );
}
