import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: it lives outside the __main layout on purpose, so no
// sidebar, header or session is involved.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen w-full bg-white flex-center">
      <h1 className="font-primary-black text-8xl leading-none text-[#e34935]">
        Fei
      </h1>
    </main>
  );
}
