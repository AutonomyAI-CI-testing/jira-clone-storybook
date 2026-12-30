import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }, { name: "description", content: "Fei" }];
};

export default function FeiRoute() {
  return (
    <main className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
