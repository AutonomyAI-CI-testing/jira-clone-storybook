import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      {/* The page keeps a fixed white ground, so the wordmark is pinned to the
          danger red rather than the theme token: --color-font-danger turns into
          a light red in dark themes, which would be unreadable on white. */}
      <h1 className="font-primary-black text-8xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
