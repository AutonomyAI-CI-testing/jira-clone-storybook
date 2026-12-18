import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: it sits outside the main layout, so it renders without the
// header and sidebar. `bg-white` / `text-black` come from the Tailwind config's
// own colors, not the themed tokens, so the page stays white on black text in
// every theme.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl leading-none text-black">
        Fei
      </h1>
    </main>
  );
}
