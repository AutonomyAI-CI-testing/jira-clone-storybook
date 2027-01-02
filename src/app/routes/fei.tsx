import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page, deliberately outside the main layout so nothing but the
 * word is on screen. The white background and black type are literal, not
 * semantic tokens: the page has to stay white in every theme.
 */
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </main>
  );
}
