import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    <main className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="text-center font-primary-black text-5xl text-[var(--Red700)]">
        Fei
      </h1>
    </main>
  );
}
