import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <main className="flex h-screen w-full bg-white flex-center">
      <h1 className="font-primary-black text-8xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
