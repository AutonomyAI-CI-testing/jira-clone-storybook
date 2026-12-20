import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      {/* This page is deliberately theme-independent (always a white surface),
          so the red is pinned to the palette rather than using a semantic
          token: --color-font-danger resolves to a pale red under the dark
          themes, which would be unreadable on this always-white background. */}
      <h1 className="font-primary-black text-5xl text-[color:var(--Red700)]">
        Fei
      </h1>
    </div>
  );
}
