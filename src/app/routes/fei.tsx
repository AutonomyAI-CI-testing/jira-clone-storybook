import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: it sits outside the main layout on purpose, so nothing but
// the word itself is rendered. The background and the text colour are pinned
// rather than themed, so the page looks the same in every theme. The red is
// pinned for the same reason: the themed danger red turns pale on a white page.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </main>
  );
}
