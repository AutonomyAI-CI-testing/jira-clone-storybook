import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: a pinned white ground with a single centred wordmark,
// ignoring the active theme so the ground stays white in every colour
// scheme. The red is the palette's light-theme danger text (--Red800),
// not --color-font-danger, which lightens to an unreadable tint on white.
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </div>
  );
}
