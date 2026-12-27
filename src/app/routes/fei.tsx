import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

/**
 * Standalone page: white canvas, a single word centered.
 * Deliberately outside the `__main` layout (no header, no navigation) and
 * theme-independent, so the white background stays white in every theme.
 */
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}
