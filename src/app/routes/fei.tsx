import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: a white canvas with the word "Fei" centred in a large black
 * typeface, and nothing else. It is registered outside the `__main` layout on
 * purpose, so no header, sidebar or breadcrumb is rendered around it.
 *
 * The colours are deliberately literal rather than semantic tokens: this page
 * is meant to look the same in every theme (light, dark, lava, lime, barbie).
 */
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
