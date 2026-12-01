import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page, deliberately outside the __main layout: no header, no
// sidebar, no session gate. The white surface and the red wordmark are fixed,
// so the page reads the same in every theme: the `light` class pins the
// light-theme tokens for this subtree, since a white page under a dark theme
// would otherwise resolve `text-font-danger` to a red meant for dark surfaces.
export default function FeiRoute() {
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl text-font-danger">Fei</h1>
    </div>
  );
}
