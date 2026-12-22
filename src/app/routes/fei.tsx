import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  const title = "Fei";

  return [{ title }];
};

// This page is deliberately theme-independent: the surface stays white and the
// word keeps its colour under every theme, so the values are literal rather
// than the themeable tokens. Red is the design system's alarm red (--Red600).
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl leading-none text-[#e34935]">
        Fei
      </h1>
    </main>
  );
}
