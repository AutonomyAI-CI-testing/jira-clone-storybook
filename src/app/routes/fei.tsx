import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-[var(--Neutral0)]">
      <h1 className="font-primary-black text-[6rem] leading-none text-[var(--Red600)]">
        Fei
      </h1>
    </main>
  );
}
