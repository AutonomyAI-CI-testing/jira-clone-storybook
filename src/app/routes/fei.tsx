import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone splash page: deliberately outside the __main layout and fixed to
// white/red so it reads the same whichever theme the visitor has selected.
// The red is pinned to the raw palette token because the semantic
// --color-font-danger resolves to a pale tint in the dark skins, which would
// not hold up against this page's fixed white background.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[var(--Red800)]">Fei</h1>
    </main>
  );
}
