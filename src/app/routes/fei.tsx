import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      {/* This page pins its own white surface, so it uses a fixed red instead of
          the theme-dependent danger token, which turns pale on dark themes. */}
      <h1 className="font-primary-black text-7xl text-[var(--Red700)]">Fei</h1>
    </div>
  );
}
