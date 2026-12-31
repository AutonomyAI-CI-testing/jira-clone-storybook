import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Plain, theme-independent page: white surface, a single word centered.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-[var(--Neutral0)]">
      <h1 className="font-primary-black text-7xl text-[var(--Red700)]">Fei</h1>
    </main>
  );
}
