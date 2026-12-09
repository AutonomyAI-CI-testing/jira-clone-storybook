import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone splash page: a plain white canvas with a single centered word.
// It sits outside the __main layout on purpose, so no header, sidebar or
// breadcrumb is rendered around it.
//
// The `light` class pins this subtree to the light theme's tokens: the canvas is
// always white, so the word must take the light theme's red rather than the pale
// one the dark, lava and lime themes use, which would not be readable here.
export default function FeiRoute() {
  return (
    <main className="light grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </main>
  );
}
