import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// A deliberately plain page: a white canvas with a single centered word.
// The colours are fixed rather than semantic, because this page must keep a
// white canvas and the same red word whatever theme is active. The red is the
// palette's Alert Red (`--Red600`), not an invented shade.
export default function FeiRoute() {
  return (
    <main className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </main>
  );
}
