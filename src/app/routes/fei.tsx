import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: a white background with "Fei" centred on it and nothing
 * else. `white` and `black` are the literal colour entries this Tailwind
 * config declares, and they are deliberate here: the page has to stay white
 * with black type in every theme, so it does not use the themeable
 * surface/font tokens.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
