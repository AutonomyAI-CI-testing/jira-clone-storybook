import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone splash page: a plain white canvas with a single centered word.
// It sits outside the __main layout on purpose, so no header, sidebar or
// breadcrumb is rendered around it.
export default function FeiRoute() {
  return (
    <main className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
