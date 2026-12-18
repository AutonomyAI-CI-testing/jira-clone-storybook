import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: it sits outside the main layout, so it renders without the
// header and sidebar. The white background comes from the Tailwind config's own
// colors and the word uses the raw red palette step, not the themed tokens, so
// the page keeps the same white background and the same red word in every theme
// (the themed `text-font-danger` resolves to a pale red under the dark themes).
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl leading-none text-[var(--Red600)]">
        Fei
      </h1>
    </main>
  );
}
