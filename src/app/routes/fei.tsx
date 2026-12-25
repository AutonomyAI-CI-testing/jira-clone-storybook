import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: it sits outside the main layout on purpose, so it renders
// only a white page with the word "Fei" and none of the app shell around it.
// The colours and the type size are literal rather than theme tokens, because
// the page stays white and red in every theme. The red is the repo's own
// `--Red600` (#e34935, the value behind `icon-danger` and `border-danger`); the
// semantic `text-font-danger` would flip to the pale `--Red300` in the dark
// themes, which is barely legible on this page's permanently white background.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[#e34935]">Fei</h1>
    </div>
  );
}
