import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

/**
 * Standalone page: a white background with "Fei" centred on it and nothing
 * else. `white` is a literal entry this Tailwind config declares, and the red
 * comes from the raw palette (`--Red600`) rather than the themeable
 * `text-font-danger` token, both on purpose: the page has to stay white with
 * the same red type in every theme.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
}
